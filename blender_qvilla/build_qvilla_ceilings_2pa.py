#!/usr/bin/env python3
"""
Q-Villa 1:1 BIM Ceiling Builder & Cycles Renderer — ONLY 2 FINALIZED METHODS
- PA 1: Trần Giật Cấp Hở Bo Cong Vát 3D (R140/R120 + Nẹp Ron Đen 10mm + LED COB 3000K giấu kín)
- PA 2: Trần Bay Thả Nổi / Đồng Cốt Bo Cong (1 lớp tấm rỗng giữa, rãnh hở sáng trắng 150-180mm,
        nẹp ron đen 15mm góc 90° lùi vào 130-140mm mặt phẳng đáy tấm giữa chuẩn @thachcaohn)
  + 05 Phòng Ngủ Video 1: Trần Bay Thả Nổi 1 lớp R450-R500, khe hở 180-200mm nhập hộc rèm.

Includes exact recessed Ø75 / Mini Ø45 downlight cutouts (264c10df) & exact linear AC grilles G1-G10 (ĐH-01/ĐH-02).
Non-destructive: does NOT modify build_qvilla_tang1/2/3.py or existing Master .blend files.

Usage:
  /Applications/Blender.app/Contents/MacOS/Blender --background \
    --python blender_qvilla/build_qvilla_ceilings_2pa.py -- \
    --floor {T1|T2|T3|ALL} --pa {PA1|PA2|ALL} --samples 96 [--only cam1,cam2] [--save-blend]
"""
import argparse
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector

ROOT = "/Users/phungchinh/Documents/antigravity/noble-pasteur"
BDIR = os.path.join(ROOT, "blender_qvilla")
OUT_DIR = os.path.join(ROOT, "assets", "tran_blender_1to1")
os.makedirs(OUT_DIR, exist_ok=True)
sys.path.insert(0, BDIR)


# =============================================================================
# 1. CLI ARGS
# =============================================================================
def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1:]
    else:
        argv = []
    p = argparse.ArgumentParser()
    p.add_argument("--floor", choices=["T1", "T2", "T3", "ALL"], default="ALL")
    p.add_argument("--pa", choices=["PA1", "PA2", "ALL"], default="ALL")
    p.add_argument("--samples", type=int, default=96)
    p.add_argument("--res-x", type=int, default=1600)
    p.add_argument("--res-y", type=int, default=900)
    p.add_argument("--only", type=str, default="")
    p.add_argument("--skip-save", action="store_true")
    return p.parse_args(argv)


# =============================================================================
# 2. EXTRA MATERIALS (4000K / 5000K / 3000K LED, MATTE BLACK REVEAL, DARK PLENUM)
# =============================================================================
def ensure_extra_materials(mats_dict):
    def make_mat(name, rgba, roughness=0.45, metallic=0.0, emission=None, emission_str=0.0):
        if name in bpy.data.materials:
            mats_dict[name] = bpy.data.materials[name]
            return mats_dict[name]
        mat = bpy.data.materials.new(name=name)
        mat.use_nodes = True
        nt = mat.node_tree
        nt.nodes.clear()
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if emission is not None and emission_str > 0.0:
            if "Emission Color" in bsdf.inputs:
                bsdf.inputs["Emission Color"].default_value = emission
            if "Emission Strength" in bsdf.inputs:
                bsdf.inputs["Emission Strength"].default_value = emission_str
        nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
        mats_dict[name] = mat
        return mat

    make_mat("Reveal_Matte_Black", (0.015, 0.016, 0.018, 1.0), roughness=0.58, metallic=0.25)
    make_mat("AC_Plenum_Black", (0.006, 0.006, 0.008, 1.0), roughness=0.92, metallic=0.0)
    make_mat("Fan_Matte_Black", (0.028, 0.030, 0.034, 1.0), roughness=0.38, metallic=0.42)
    make_mat("Gypsum_Ceiling_Pure", (0.945, 0.938, 0.926, 1.0), roughness=0.88, metallic=0.0)
    make_mat("Gypsum_Cove_Inner", (0.962, 0.955, 0.944, 1.0), roughness=0.85, metallic=0.0)
    make_mat("LED_3000K_Cove", (1.0, 0.84, 0.60, 1.0), roughness=0.3, emission=(1.0, 0.78, 0.48, 1.0), emission_str=11.0)
    make_mat("LED_3000K_Wash", (1.0, 0.85, 0.62, 1.0), roughness=0.3, emission=(1.0, 0.80, 0.50, 1.0), emission_str=8.5)
    make_mat("LED_4000K_Spot", (1.0, 0.95, 0.88, 1.0), roughness=0.15, emission=(1.0, 0.93, 0.84, 1.0), emission_str=18.0)
    make_mat("LED_5000K_Spot", (0.93, 0.97, 1.0, 1.0), roughness=0.15, emission=(0.90, 0.95, 1.0, 1.0), emission_str=20.0)
    make_mat("Barrisol_3500K_Soft", (1.0, 0.94, 0.86, 1.0), roughness=0.35, emission=(1.0, 0.91, 0.79, 1.0), emission_str=6.5)


def get_or_create_col(name):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    return col


def link_to_col(obj, col_name):
    col = get_or_create_col(col_name)
    for c in list(obj.users_collection):
        c.objects.unlink(obj)
    col.objects.link(obj)
    return obj


def clear_collection_objects(col_name):
    if col_name not in bpy.data.collections:
        return
    col = bpy.data.collections[col_name]
    for obj in list(col.objects):
        bpy.data.objects.remove(obj, do_unlink=True)


def remove_old_lights_and_cams(col_name="09_Cameras_AnhSang"):
    if col_name not in bpy.data.collections:
        return
    col = bpy.data.collections[col_name]
    for obj in list(col.objects):
        if obj.type in ("LIGHT", "CAMERA"):
            bpy.data.objects.remove(obj, do_unlink=True)


def set_cycles_settings(scene, samples=96, res_x=1600, res_y=900, exposure=0.25):
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for d in prefs.devices:
        d.use = (d.type == "METAL")
    scene.cycles.device = "GPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = 0.015
    scene.cycles.use_denoising = True
    if hasattr(scene.cycles, "denoiser"):
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
    scene.cycles.max_bounces = 8
    scene.cycles.diffuse_bounces = 4
    scene.cycles.glossy_bounces = 4
    scene.cycles.transmission_bounces = 6
    scene.cycles.sample_clamp_indirect = 8.0
    scene.view_settings.view_transform = "AgX"
    try:
        scene.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        scene.view_settings.look = "None"
    scene.view_settings.exposure = exposure
    scene.render.resolution_x = res_x
    scene.render.resolution_y = res_y
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"


# =============================================================================
# 3. TRUE-3D BMESH CEILING & FIXTURE PRIMITIVES
# =============================================================================
def box_bounds(name, x0, x1, y0, y1, z0, z1, mat, col_name, bevel_w=0.0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    sx, sy, sz = (x1 - x0), (y1 - y0), (z1 - z0)
    cx, cy, cz = (x0 + x1) * 0.5, (y0 + y1) * 0.5, (z0 + z1) * 0.5
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    for v in mesh.vertices:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    obj = bpy.data.objects.new(name, mesh)
    obj.location = (cx, cy, cz)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    if bevel_w > 0:
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel_w
        bev.segments = 2
        for p in obj.data.polygons:
            p.use_smooth = True
    return obj


def cyl_obj(name, cx, cy, cz, radius, height, mat, col_name, segs=32, radius_top=None):
    bm = bmesh.new()
    rt = radius if radius_top is None else radius_top
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=radius, radius2=rt, depth=height)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = (cx, cy, cz)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def build_rounded_rect_loop(cx, cy, w, d, r, n_arc=10):
    """Returns CCW list of (x, y) points tracing a rounded rectangle."""
    hw, hd = w * 0.5, d * 0.5
    rr = min(r, hw - 0.005, hd - 0.005)
    corners = [
        (cx + hw - rr, cy + hd - rr, 0.0),
        (cx - hw + rr, cy + hd - rr, math.pi * 0.5),
        (cx - hw + rr, cy - hd + rr, math.pi),
        (cx + hw - rr, cy - hd + rr, math.pi * 1.5),
    ]
    pts = []
    for ox, oy, a0 in corners:
        for i in range(n_arc + 1):
            ang = a0 + (i / n_arc) * (math.pi * 0.5)
            pts.append((ox + rr * math.cos(ang), oy + rr * math.sin(ang)))
    return pts


def project_to_rect(px, py, cx, cy, x0, x1, y0, y1):
    """Projects ray from (cx, cy) through (px, py) onto outer rectangle [x0,x1]x[y0,y1]."""
    dx, dy = px - cx, py - cy
    tx = ((x1 - cx) / dx) if dx > 1e-9 else (((x0 - cx) / dx) if dx < -1e-9 else 1e9)
    ty = ((y1 - cy) / dy) if dy > 1e-9 else (((y0 - cy) / dy) if dy < -1e-9 else 1e9)
    t = min(abs(tx), abs(ty))
    return (cx + t * dx, cy + t * dy)


def add_slab_with_rounded_opening(name, x0, x1, y0, y1, z0, z1, cx, cy, ow, od, r, mat, col_name, n_arc=10):
    """Clean quad-bridged gypsum ceiling slab with rounded rectangular aperture (zero booleans!)."""
    in_pts = build_rounded_rect_loop(cx, cy, ow, od, r, n_arc=n_arc)
    out_pts = [project_to_rect(px, py, cx, cy, x0, x1, y0, y1) for px, py in in_pts]
    n = len(in_pts)

    bm = bmesh.new()
    in_b = [bm.verts.new((px, py, z0)) for px, py in in_pts]
    in_t = [bm.verts.new((px, py, z1)) for px, py in in_pts]
    out_b = [bm.verts.new((px, py, z0)) for px, py in out_pts]
    out_t = [bm.verts.new((px, py, z1)) for px, py in out_pts]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([in_b[i], out_b[i], out_b[j], in_b[j]])
        bm.faces.new([out_t[i], in_t[i], in_t[j], out_t[j]])
        bm.faces.new([out_b[i], out_t[i], out_t[j], out_b[j]])
        bm.faces.new([in_b[j], in_t[j], in_t[i], in_b[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    return obj


def add_rounded_slab_solid(name, cx, cy, w, d, r, z0, z1, mat, col_name, n_arc=10, bevel_w=0.004):
    pts = build_rounded_rect_loop(cx, cy, w, d, r, n_arc=n_arc)
    bm = bmesh.new()
    vb = [bm.verts.new((px, py, z0)) for px, py in pts]
    vt = [bm.verts.new((px, py, z1)) for px, py in pts]
    bm.faces.new(vb[::-1])
    bm.faces.new(vt)
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([vb[i], vb[j], vt[j], vt[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = True
    if bevel_w > 0:
        bev = obj.modifiers.new("Bevel", "BEVEL")
        bev.width = bevel_w
        bev.segments = 2
    return obj


def add_rounded_band(name, cx, cy, w_in, d_in, r_in, w_out, d_out, r_out, z0, z1, mat, col_name, n_arc=10):
    """Extruded closed ring following a rounded rectangle contour (for 10mm matte black base reveal)."""
    in_pts = build_rounded_rect_loop(cx, cy, w_in, d_in, r_in, n_arc=n_arc)
    out_pts = build_rounded_rect_loop(cx, cy, w_out, d_out, r_out, n_arc=n_arc)
    n = len(in_pts)
    bm = bmesh.new()
    ib = [bm.verts.new((px, py, z0)) for px, py in in_pts]
    it = [bm.verts.new((px, py, z1)) for px, py in in_pts]
    ob = [bm.verts.new((px, py, z0)) for px, py in out_pts]
    ot = [bm.verts.new((px, py, z1)) for px, py in out_pts]
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([ib[i], ob[i], ob[j], ib[j]])
        bm.faces.new([ot[i], it[i], it[j], ot[j]])
        bm.faces.new([ob[i], ot[i], ot[j], ob[j]])
        bm.faces.new([ib[j], it[j], it[i], ib[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def add_sharp_rect_reveal(name, cx, cy, w, d, stroke_w, z_face, depth, mat, col_name):
    """Exact 15mm sharp-90° mitered black reveal rectangle inlaid flush on flat central panel underside (@thachcaohn)."""
    hw, hd = w * 0.5, d * 0.5
    s = stroke_w
    z0, z1 = z_face - 0.002, z_face + depth
    # 4 crisp straight bars meeting at clean 90° corners
    box_bounds(f"{name}_N", cx - hw, cx + hw, cy + hd - s, cy + hd, z0, z1, mat, col_name)
    box_bounds(f"{name}_S", cx - hw, cx + hw, cy - hd, cy - hd + s, z0, z1, mat, col_name)
    box_bounds(f"{name}_W", cx - hw, cx - hw + s, cy - hd + s, cy + hd - s, z0, z1, mat, col_name)
    box_bounds(f"{name}_E", cx + hw - s, cx + hw, cy - hd + s, cy + hd - s, z0, z1, mat, col_name)


def add_pa1_3d_curved_cove(
    name, x0, x1, y0, y1, cx, cy, ow, od, r_corner, z_low, z_high, r_cove,
    mats, col_name="04_TranThachCao_Den_DH", light_col="09_Cameras_AnhSang",
    cove_energy=18.0
):
    """
    PA 1 — Trần Giật Cấp Hở Bo Cong Vát 3D (Thạch cao Lâm Vũ / DT3DMODEL #3 & #8):
      1) Outer flat gypsum slab at z_low with rounded aperture (ow + 2*(r_cove + reveal_w))
      2) Crisp 10mm matte black base reveal ring (10×8mm recessed slightly at aperture base)
      3) Sculptural 12-step quarter-round 3D concave gypsum cove rising smoothly from z_low to z_high - 0.035m
         (Wait: top lip rolls inward toward center, hiding LED strip tucked behind the rim!)
      4) Concealed 3000K COB LED emitter strip seated inside the top back ledge
      5) Upper continuous recessed ceiling slab at z_high
      6) Real upward-bouncing linear Cycles area lights inside the cove for velvety warm glow!
    """
    reveal_gap = 0.012  # 12mm architectural shadow groove
    # Aperture edge starts just outside the 10mm reveal + quarter-round horizontal run (r_cove)
    slab_ow = ow + 2.0 * (r_cove + reveal_gap)
    slab_od = od + 2.0 * (r_cove + reveal_gap)
    slab_r = r_corner + r_cove + reveal_gap

    add_slab_with_rounded_opening(
        f"{name}_OuterSlab", x0, x1, y0, y1, z_low, z_low + 0.055,
        cx, cy, slab_ow, slab_od, slab_r, mats["Gypsum_Ceiling_Pure"], col_name, n_arc=12
    )

    # Crisp 10mm matte black base reveal hugging the outer foot of the 3D curve (exact Lâm Vũ photo!)
    add_rounded_band(
        f"{name}_BlackReveal10", cx, cy,
        ow + 2.0 * r_cove, od + 2.0 * r_cove, r_corner + r_cove,
        slab_ow + 0.004, slab_od + 0.004, slab_r + 0.002,
        z_low - 0.002, z_low + 0.018, mats["Reveal_Matte_Black"], col_name, n_arc=12
    )

    # Sculptural 3D Concave Quarter-Round Rim (12 smooth steps from z_low outer to z_rim inner/upward)
    # Profile sweeps smoothly from horizontal at base (outer) curving vertically upward toward the center aperture
    n_prof = 12
    rings = []
    # Top lip height stops 45mm below z_high so warm 3000K indirect LED spills smoothly onto upper ceiling!
    v_rise = min(r_cove, (z_high - z_low) - 0.048)
    for j in range(n_prof + 1):
        # ang=0 -> base outer edge (offset=r_cove, z=z_low); ang=pi/2 -> top vertical inner rim (offset=0, z=z_low+v_rise)
        ang = (j / n_prof) * (math.pi * 0.5)
        offset = r_cove * math.cos(ang)
        z_cur = z_low + v_rise * math.sin(ang)
        pts = build_rounded_rect_loop(cx, cy, ow + 2.0 * offset, od + 2.0 * offset, r_corner + offset, n_arc=12)
        rings.append((pts, z_cur))

    bm = bmesh.new()
    v_rings = [[bm.verts.new((px, py, zc)) for px, py in pts] for pts, zc in rings]
    n_loop = len(v_rings[0])
    for j in range(n_prof):
        for i in range(n_loop):
            inext = (i + 1) % n_loop
            bm.faces.new([v_rings[j][i], v_rings[j][inext], v_rings[j + 1][inext], v_rings[j + 1][i]])

    # Inner vertical backwall/lip return (24mm thick sculptural lip hiding the LED channel!)
    lip_thk = 0.024
    top_pts = build_rounded_rect_loop(cx, cy, ow + 2.0 * lip_thk, od + 2.0 * lip_thk, r_corner + lip_thk, n_arc=12)
    z_top = z_low + v_rise
    z_shelf = z_top - 0.032
    v_top_out = [bm.verts.new((px, py, z_top)) for px, py in top_pts]
    v_shelf_out = [bm.verts.new((px, py, z_shelf)) for px, py in top_pts]
    for i in range(n_loop):
        inext = (i + 1) % n_loop
        bm.faces.new([v_rings[-1][i], v_rings[-1][inext], v_top_out[inext], v_top_out[i]])
        bm.faces.new([v_top_out[i], v_top_out[inext], v_shelf_out[inext], v_shelf_out[i]])

    # Close backing wall down to z_low + 0.055 so outer cavity looks solid from all grazing angles
    v_back_bot = [bm.verts.new((px, py, z_low + 0.05)) for px, py in top_pts]
    for i in range(n_loop):
        inext = (i + 1) % n_loop
        bm.faces.new([v_shelf_out[i], v_shelf_out[inext], v_back_bot[inext], v_back_bot[i]])

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Cove3D_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(f"{name}_Cove3D", mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mats["Gypsum_Cove_Inner"])
    for p in obj.data.polygons:
        p.use_smooth = True

    # Concealed LED 3000K COB emitter strip tucked just behind the inner vertical lip
    led_off = lip_thk + 0.018
    add_rounded_band(
        f"{name}_COB_LED", cx, cy,
        ow + 2.0 * led_off, od + 2.0 * led_off, r_corner + led_off,
        ow + 2.0 * (led_off + 0.016), od + 2.0 * (led_off + 0.016), r_corner + led_off + 0.016,
        z_shelf + 0.004, z_shelf + 0.016, mats["LED_3000K_Cove"], col_name, n_arc=12
    )

    # Upper continuous recessed ceiling slab covering the entire room plenum
    box_bounds(f"{name}_UpperSlab", x0 - 0.02, x1 + 0.02, y0 - 0.02, y1 + 0.02, z_high, z_high + 0.06, mats["Gypsum_Ceiling_Pure"], col_name)

    # Soft upward-facing 3000K cove bounce strip lights along all 4 sides inside the cove
    z_lt = z_top + 0.012
    for tag, lx, ly, sx, sy in [
        ("N", cx, cy + od * 0.5 + 0.055, ow * 0.80, 0.05),
        ("S", cx, cy - od * 0.5 - 0.055, ow * 0.80, 0.05),
        ("W", cx - ow * 0.5 - 0.055, cy, 0.05, od * 0.80),
        ("E", cx + ow * 0.5 + 0.055, cy, 0.05, od * 0.80),
    ]:
        # Rotated slightly inward & upward so warm 3000K washes smoothly across the upper recessed plane
        ldata = bpy.data.lights.new(f"{name}_CoveLt_{tag}", type="AREA")
        ldata.shape = "RECTANGLE"
        ldata.size = sx
        ldata.size_y = sy
        ldata.energy = cove_energy
        ldata.color = (1.0, 0.78, 0.46)
        lobj = bpy.data.objects.new(f"{name}_CoveLt_{tag}", ldata)
        lobj.location = (lx, ly, z_lt)
        # Point straight UP (+Z = (0,0,1))
        lobj.rotation_euler = (math.pi, 0.0, 0.0)
        link_to_col(lobj, light_col)


def add_pa2_flush_floating_ceiling(
    name, x0, x1, y0, y1, cx, cy, ow, od, r_corner, z_ceil, moat_w, moat_depth, reveal_inset,
    mats, col_name="04_TranThachCao_Den_DH", light_col="09_Cameras_AnhSang",
    moat_energy=22.0, reveal_w=0.015
):
    """
    PA 2 — Trần Bay Thả Nổi / Đồng Cốt Bo Cong (Exact @thachcaohn TikTok spec):
      1) Outer flat ceiling slab at z_ceil with rounded aperture (ow, od, r_corner)
      2) Spotless pure-white recessed vertical moat rising moat_depth (150mm) — ZERO black trim in moat!
      3) Upper continuous slab closing the moat top (pure white indirect glowing band)
      4) Central coplanar floating panel (1-layer hollow center!) flush at exact z_ceil inside moat by moat_w (150-165mm)
      5) Exact 15mm matte black reveal band with SMOOTH CONCENTRIC rounded corners parallel to
         the central floating panel rim (R_ron = R_tam - inset), maintaining a uniform 125-140mm
         white border on both straight edges AND all 4 curved corners!
    """
    # 1) Outer flat ceiling slab
    add_slab_with_rounded_opening(
        f"{name}_OuterSlab", x0, x1, y0, y1, z_ceil, z_ceil + 0.06,
        cx, cy, ow, od, r_corner, mats["Gypsum_Ceiling_Pure"], col_name, n_arc=12
    )
    # 2) Pure spotless white vertical moat wall rising to z_ceil + moat_depth
    z_top = z_ceil + moat_depth
    add_rounded_band(
        f"{name}_MoatOuterWall", cx, cy,
        ow, od, r_corner,
        ow + 0.04, od + 0.04, r_corner + 0.02,
        z_ceil + 0.02, z_top, mats["Gypsum_Cove_Inner"], col_name, n_arc=12
    )
    # 3) Upper continuous pure-white ceiling slab closing moat
    box_bounds(f"{name}_MoatTopSlab", cx - ow * 0.5 - 0.14, cx + ow * 0.5 + 0.14,
               cy - od * 0.5 - 0.14, cy + od * 0.5 + 0.14, z_top, z_top + 0.05,
               mats["Gypsum_Cove_Inner"], col_name)

    # 4) Central 1-layer hollow-core floating panel flush at EXACT z_ceil!
    pw = ow - 2.0 * moat_w
    pd = od - 2.0 * moat_w
    pr = max(0.22, r_corner - moat_w)
    add_rounded_slab_solid(
        f"{name}_CenterPanel", cx, cy, pw, pd, pr,
        z_ceil, z_ceil + 0.026, mats["Gypsum_Ceiling_Pure"], col_name, n_arc=12, bevel_w=0.003
    )
    # Recessed inner LED fascia rim sitting slightly inside edge (+30mm lip) so moat glows uniformly without hot spots!
    add_rounded_band(
        f"{name}_InnerLip", cx, cy,
        pw - 0.07, pd - 0.07, max(0.18, pr - 0.035),
        pw - 0.03, pd - 0.03, max(0.20, pr - 0.015),
        z_ceil + 0.026, z_ceil + 0.075, mats["Gypsum_Cove_Inner"], col_name, n_arc=12
    )
    add_rounded_band(
        f"{name}_MoatLED", cx, cy,
        pw - 0.03, pd - 0.03, max(0.20, pr - 0.015),
        pw - 0.002, pd - 0.002, pr,
        z_ceil + 0.028, z_ceil + 0.042, mats["LED_3000K_Cove"], col_name, n_arc=12
    )

    # 5) 15mm matte black reveal band with CONCENTRIC rounded corners parallel to floating panel rim!
    rev_w_out = pw - 2.0 * reveal_inset
    rev_d_out = pd - 2.0 * reveal_inset
    rev_r_out = max(0.08, pr - reveal_inset)
    rev_w_in = rev_w_out - 2.0 * reveal_w
    rev_d_in = rev_d_out - 2.0 * reveal_w
    rev_r_in = max(0.06, rev_r_out - reveal_w)
    add_rounded_band(
        f"{name}_BlackReveal15", cx, cy,
        rev_w_in, rev_d_in, rev_r_in,
        rev_w_out, rev_d_out, rev_r_out,
        z_ceil - 0.002, z_ceil + 0.014,
        mats["Reveal_Matte_Black"], col_name, n_arc=12
    )

    # Soft upward-facing glowing LED bounce inside moat for uniform spotless luminous band
    for tag, lx, ly, sx, sy in [
        ("N", cx, cy + (pd + moat_w) * 0.5, pw * 0.85, moat_w * 0.65),
        ("S", cx, cy - (pd + moat_w) * 0.5, pw * 0.85, moat_w * 0.65),
        ("W", cx - (pw + moat_w) * 0.5, cy, moat_w * 0.65, pd * 0.85),
        ("E", cx + (pw + moat_w) * 0.5, cy, moat_w * 0.65, pd * 0.85),
    ]:
        ldata = bpy.data.lights.new(f"{name}_MoatLt_{tag}", type="AREA")
        ldata.shape = "RECTANGLE"
        ldata.size = sx
        ldata.size_y = sy
        ldata.energy = moat_energy
        ldata.color = (1.0, 0.78, 0.47)
        lobj = bpy.data.objects.new(f"{name}_MoatLt_{tag}", ldata)
        lobj.location = (lx, ly, z_ceil + 0.045)
        lobj.rotation_euler = (math.pi, 0.0, 0.0)
        link_to_col(lobj, light_col)


def add_bedroom_floating_slab(
    name, x0_room, x1_room, y0_room, y1_room,
    x0_slab, x1_slab, y0_slab, y1_slab, r_corner,
    z_upper, z_float, mats, col_name="04_TranThachCao_Den_DH", light_col="09_Cameras_AnhSang",
    glow_energy=18.0
):
    """Video 1 1-layer hollow-core floating ceiling for the 5 bedrooms (R450-R500, 180-200mm perimeter gap)."""
    cx = (x0_slab + x1_slab) * 0.5
    cy = (y0_slab + y1_slab) * 0.5
    sw = x1_slab - x0_slab
    sd = y1_slab - y0_slab

    # Upper continuous ceiling slab painted pure white
    box_bounds(f"{name}_Upper", x0_room - 0.02, x1_room + 0.02, y0_room - 0.02, y1_room + 0.02,
               z_upper, z_upper + 0.06, mats["Gypsum_Cove_Inner"], col_name)

    # Floating 1-layer panel with smooth rounded corners
    add_rounded_slab_solid(
        f"{name}_FloatPanel", cx, cy, sw, sd, r_corner,
        z_float, z_float + 0.026, mats["Gypsum_Ceiling_Pure"], col_name, n_arc=12, bevel_w=0.003
    )
    # Recessed LED fascia lip on top edge + continuous warm 3000K COB strip washing upward onto upper slab
    add_rounded_band(
        f"{name}_FasciaLip", cx, cy,
        sw - 0.14, sd - 0.14, max(0.20, r_corner - 0.07),
        sw - 0.09, sd - 0.09, max(0.22, r_corner - 0.045),
        z_float + 0.026, z_float + 0.065, mats["Gypsum_Cove_Inner"], col_name, n_arc=12
    )
    add_rounded_band(
        f"{name}_LED3000K", cx, cy,
        sw - 0.09, sd - 0.09, max(0.22, r_corner - 0.045),
        sw - 0.06, sd - 0.06, max(0.24, r_corner - 0.03),
        z_float + 0.028, z_float + 0.042, mats["LED_3000K_Cove"], col_name, n_arc=12
    )

    # Upward perimeter LED wash lights
    for tag, lx, ly, sx, sy in [
        ("N", cx, y1_slab - 0.02, sw * 0.85, 0.06),
        ("S", cx, y0_slab + 0.02, sw * 0.85, 0.06),
        ("W", x0_slab + 0.02, cy, 0.06, sd * 0.85),
        ("E", x1_slab - 0.02, cy, 0.06, sd * 0.85),
    ]:
        ldata = bpy.data.lights.new(f"{name}_GlowLt_{tag}", type="AREA")
        ldata.shape = "RECTANGLE"
        ldata.size = sx
        ldata.size_y = sy
        ldata.energy = glow_energy
        ldata.color = (1.0, 0.78, 0.46)
        lobj = bpy.data.objects.new(f"{name}_GlowLt_{tag}", ldata)
        lobj.location = (lx, ly, z_float + 0.045)
        lobj.rotation_euler = (math.pi, 0.0, 0.0)
        link_to_col(lobj, light_col)


def add_recessed_downlight(
    name, x, y, z_ceil, radius_cut=0.0375, kelvin_mat_key="LED_4000K_Spot",
    spot_energy=48.0, spot_color=(1.0, 0.94, 0.85), spot_deg=52.0,
    tilt_target=None, mats=None, col_name="04_TranThachCao_Den_DH", light_col="09_Cameras_AnhSang"
):
    """True-3D recessed deep-black anti-glare downlight (Φ75 or Mini Φ45) + real Cycles SPOT light."""
    r_outer = radius_cut + 0.0085
    r_baffle = radius_cut - 0.003
    # Thin white/black recessed trim bezel ring slightly proud 3mm below gypsum
    cyl_obj(f"{name}_Trim", x, y, z_ceil - 0.002, r_outer, 0.005, mats["Reveal_Matte_Black"], col_name, segs=24)
    # Dark anti-glare recessed cone inside
    cyl_obj(f"{name}_Baffle", x, y, z_ceil + 0.006, r_baffle, 0.018, mats["AC_Plenum_Black"], col_name, segs=24)
    # Glowing recessed COB lens sitting inside the dark cup
    cyl_obj(f"{name}_Lens", x, y, z_ceil + 0.001, r_baffle * 0.72, 0.004, mats[kelvin_mat_key], col_name, segs=20)

    # Real Cycles spot light aimed downward or tilted toward coffee table / art wall
    if spot_energy > 0:
        ldata = bpy.data.lights.new(f"{name}_Spot", type="SPOT")
        ldata.energy = spot_energy
        ldata.color = spot_color
        ldata.spot_size = math.radians(spot_deg)
        ldata.spot_blend = 0.55
        ldata.shadow_soft_size = 0.045
        lobj = bpy.data.objects.new(f"{name}_Spot", ldata)
        lobj.location = (x, y, z_ceil - 0.025)
        if tilt_target is not None:
            vec = Vector(tilt_target) - Vector((x, y, z_ceil - 0.025))
            lobj.rotation_euler = vec.to_track_quat("-Z", "Y").to_euler()
        link_to_col(lobj, light_col)


def add_linear_ac_grille(name, cx, cy, z_ceil, width, length, orient="Y", mats=None, col_name="04_TranThachCao_Den_DH"):
    """Exact linear slot ABS AC grille (slim white flange 18mm + dark recessed plenum + 3 black louvers)."""
    flange = 0.018
    if orient == "Y":
        sx, sy = width, length
        # Outer white ABS slim flange frame
        box_bounds(f"{name}_FlangeW", cx - sx * 0.5 - flange, cx - sx * 0.5, cy - sy * 0.5 - flange, cy + sy * 0.5 + flange, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeE", cx + sx * 0.5, cx + sx * 0.5 + flange, cy - sy * 0.5 - flange, cy + sy * 0.5 + flange, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeS", cx - sx * 0.5, cx + sx * 0.5, cy - sy * 0.5 - flange, cy - sy * 0.5, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeN", cx - sx * 0.5, cx + sx * 0.5, cy + sy * 0.5, cy + sy * 0.5 + flange, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        # Pitch-black plenum recess just below ceiling plane
        box_bounds(f"{name}_Plenum", cx - sx * 0.5, cx + sx * 0.5, cy - sy * 0.5, cy + sy * 0.5, z_ceil - 0.002, z_ceil + 0.008, mats["AC_Plenum_Black"], col_name)
        # 2 slender longitudinal matte-black slot louvers (3 air slots!)
        for dx in [-sx * 0.17, sx * 0.17]:
            box_bounds(f"{name}_Louver_{dx:.3f}", cx + dx - 0.004, cx + dx + 0.004, cy - sy * 0.49, cy + sy * 0.49, z_ceil - 0.005, z_ceil + 0.002, mats["Reveal_Matte_Black"], col_name)
    else:
        sx, sy = length, width
        box_bounds(f"{name}_FlangeS", cx - sx * 0.5 - flange, cx + sx * 0.5 + flange, cy - sy * 0.5 - flange, cy - sy * 0.5, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeN", cx - sx * 0.5 - flange, cx + sx * 0.5 + flange, cy + sy * 0.5, cy + sy * 0.5 + flange, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeW", cx - sx * 0.5 - flange, cx - sx * 0.5, cy - sy * 0.5, cy + sy * 0.5, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_FlangeE", cx + sx * 0.5, cx + sx * 0.5 + flange, cy - sy * 0.5, cy + sy * 0.5, z_ceil - 0.004, z_ceil + 0.004, mats["Gypsum_Ceiling_Pure"], col_name)
        box_bounds(f"{name}_Plenum", cx - sx * 0.5, cx + sx * 0.5, cy - sy * 0.5, cy + sy * 0.5, z_ceil - 0.002, z_ceil + 0.008, mats["AC_Plenum_Black"], col_name)
        for dy in [-sy * 0.17, sy * 0.17]:
            box_bounds(f"{name}_Louver_{dy:.3f}", cx - sx * 0.49, cx + sx * 0.49, cy + dy - 0.004, cy + dy + 0.004, z_ceil - 0.005, z_ceil + 0.002, mats["Reveal_Matte_Black"], col_name)


def add_panasonic_fan_no_led(name, fx, fy, z_mount, mats, col_name="04_TranThachCao_Den_DH", drop_len=0.30, blade_span=1.50):
    """Panasonic 5-blade matte-black Ø1.50m ceiling fan — STRICTLY NO LED DISC!"""
    r_tip = blade_span * 0.5
    # Upper canopy cup hugging ceiling
    cyl_obj(f"{name}_Canopy", fx, fy, z_mount - 0.032, 0.082, 0.064, mats["Fan_Matte_Black"], col_name, segs=28, radius_top=0.065)
    # Downrod (anchored to BTCT slab through M10/M12 mount!)
    cyl_obj(f"{name}_Rod", fx, fy, z_mount - drop_len * 0.5, 0.015, drop_len, mats["Fan_Matte_Black"], col_name, segs=16)
    # Sleek matte-black motor hub (NO LED disc on bottom!)
    z_hub = z_mount - drop_len - 0.03
    cyl_obj(f"{name}_Motor", fx, fy, z_hub, 0.105, 0.062, mats["Fan_Matte_Black"], col_name, segs=32, radius_top=0.098)
    cyl_obj(f"{name}_Cap", fx, fy, z_hub - 0.035, 0.072, 0.012, mats["Reveal_Matte_Black"], col_name, segs=28, radius_top=0.090)
    # 5 aerodynamic tapered matte-black blades
    blade_len = r_tip - 0.095
    for bi in range(5):
        ang = bi * (2.0 * math.pi / 5.0) + 0.25
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        mesh = bpy.data.meshes.new(f"{name}_Blade_{bi}_mesh")
        bm.to_mesh(mesh)
        bm.free()
        for v in mesh.vertices:
            v.co.x *= blade_len
            v.co.y *= (0.095 if v.co.x < 0 else 0.135)
            v.co.z *= 0.008
        bobj = bpy.data.objects.new(f"{name}_Blade_{bi}", mesh)
        bobj.location = (fx + (0.095 + blade_len * 0.5) * math.cos(ang),
                         fy + (0.095 + blade_len * 0.5) * math.sin(ang),
                         z_hub + 0.004)
        bobj.rotation_euler = (0.09, 0.0, ang)
        link_to_col(bobj, col_name)
        bobj.data.materials.append(mats["Fan_Matte_Black"])
        for p in bobj.data.polygons:
            p.use_smooth = True


def add_compact_barrisol_800(name, cx, cy, z_ceil, mats, col_name="04_TranThachCao_Den_DH", light_col="09_Cameras_AnhSang"):
    """Compact Ø800mm (r_open=0.40m) Zegal Barrisol dome with curved cove + crisp thin black shadow ring (264c10df!)."""
    r_open = 0.40
    r_cove = 0.10
    n_seg = 64
    n_prof = 10
    bm = bmesh.new()
    rings = []
    for j in range(n_prof + 1):
        ang_p = (j / n_prof) * (math.pi * 0.5)
        r_curr = r_open + r_cove * math.cos(ang_p)
        z_curr = z_ceil + r_cove * math.sin(ang_p)
        ring = [bm.verts.new((cx + r_curr * math.cos((i / n_seg) * 2 * math.pi),
                              cy + r_curr * math.sin((i / n_seg) * 2 * math.pi),
                              z_curr)) for i in range(n_seg)]
        rings.append(ring)
    for j in range(n_prof):
        for i in range(n_seg):
            jn = (i + 1) % n_seg
            bm.faces.new([rings[j][i], rings[j][jn], rings[j + 1][jn], rings[j + 1][i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(f"{name}_Cove_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(f"{name}_Cove", mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mats["Gypsum_Cove_Inner"])
    for p in obj.data.polygons:
        p.use_smooth = True

    # Illuminated circular Barrisol membrane recessed +100mm
    cyl_obj(f"{name}_Membrane", cx, cy, z_ceil + r_cove + 0.010, r_open + 0.012, 0.016, mats["Barrisol_3500K_Soft"], col_name, segs=64)

    # Outer crisp thin recessed black shadow ring (clear of 2×3 L18 grid & G9/G10!)
    r_in, r_out = 0.540, 0.558
    bm_r = bmesh.new()
    in_b = [bm_r.verts.new((cx + r_in * math.cos((i / n_seg) * 2 * math.pi), cy + r_in * math.sin((i / n_seg) * 2 * math.pi), z_ceil - 0.002)) for i in range(n_seg)]
    out_b = [bm_r.verts.new((cx + r_out * math.cos((i / n_seg) * 2 * math.pi), cy + r_out * math.sin((i / n_seg) * 2 * math.pi), z_ceil - 0.002)) for i in range(n_seg)]
    in_t = [bm_r.verts.new((cx + r_in * math.cos((i / n_seg) * 2 * math.pi), cy + r_in * math.sin((i / n_seg) * 2 * math.pi), z_ceil + 0.014)) for i in range(n_seg)]
    out_t = [bm_r.verts.new((cx + r_out * math.cos((i / n_seg) * 2 * math.pi), cy + r_out * math.sin((i / n_seg) * 2 * math.pi), z_ceil + 0.014)) for i in range(n_seg)]
    for i in range(n_seg):
        j = (i + 1) % n_seg
        bm_r.faces.new([in_b[i], out_b[i], out_b[j], in_b[j]])
        bm_r.faces.new([in_b[j], in_t[j], in_t[i], in_b[i]])
        bm_r.faces.new([out_b[i], out_t[i], out_t[j], out_b[j]])
    bmesh.ops.recalc_face_normals(bm_r, faces=bm_r.faces)
    mesh_r = bpy.data.meshes.new(f"{name}_BlackRing_mesh")
    bm_r.to_mesh(mesh_r)
    bm_r.free()
    obj_r = bpy.data.objects.new(f"{name}_BlackRing", mesh_r)
    link_to_col(obj_r, col_name)
    obj_r.data.materials.append(mats["Reveal_Matte_Black"])
    for p in obj_r.data.polygons:
        p.use_smooth = True

    # Soft downward area light under Barrisol disc
    ldata = bpy.data.lights.new(f"{name}_DiskLt", type="AREA")
    ldata.shape = "DISK"
    ldata.size = r_open * 1.9
    ldata.energy = 68.0
    ldata.color = (1.0, 0.92, 0.82)
    lobj = bpy.data.objects.new(f"{name}_DiskLt", ldata)
    lobj.location = (cx, cy, z_ceil + r_cove - 0.015)
    link_to_col(lobj, light_col)


def add_ceiling_slab_with_circle(name, x0, x1, y0, y1, z0, z1, hx, hy, hr, mat, col_name):
    bm = bmesh.new()
    n_seg = 64
    outer_pts = []
    for i in range(n_seg):
        th = (i / n_seg) * math.pi * 2.0
        dx, dy = math.cos(th), math.sin(th)
        tx = ((x1 - hx) / dx) if dx > 1e-6 else (((x0 - hx) / dx) if dx < -1e-6 else 1e9)
        ty = ((y1 - hy) / dy) if dy > 1e-6 else (((y0 - hy) / dy) if dy < -1e-6 else 1e9)
        t = min(abs(tx), abs(ty))
        outer_pts.append((hx + t * dx, hy + t * dy))
    in_b = [bm.verts.new((hx + hr * math.cos((i / n_seg) * 2 * math.pi), hy + hr * math.sin((i / n_seg) * 2 * math.pi), z0)) for i in range(n_seg)]
    in_t = [bm.verts.new((hx + hr * math.cos((i / n_seg) * 2 * math.pi), hy + hr * math.sin((i / n_seg) * 2 * math.pi), z1)) for i in range(n_seg)]
    out_b = [bm.verts.new((px, py, z0)) for px, py in outer_pts]
    out_t = [bm.verts.new((px, py, z1)) for px, py in outer_pts]
    for i in range(n_seg):
        j = (i + 1) % n_seg
        bm.faces.new([in_b[i], out_b[i], out_b[j], in_b[j]])
        bm.faces.new([in_t[j], out_t[j], out_t[i], in_t[i]])
        bm.faces.new([out_b[i], out_t[i], out_t[j], out_b[j]])
        bm.faces.new([in_b[j], in_t[j], in_t[i], in_b[i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    return obj


def add_pleated_curtain_local(name, x_center, y0, y1, z0, z1, amplitude, waves, mat, col_name):
    bm = bmesh.new()
    ny, nz = 72, 5
    grid = []
    for j in range(nz + 1):
        z = z0 + (z1 - z0) * (j / nz)
        row = []
        for i in range(ny + 1):
            t = i / ny
            y = y0 + (y1 - y0) * t
            x = x_center + amplitude * math.sin(t * waves * math.pi * 2.0)
            row.append(bm.verts.new((x, y, z)))
        grid.append(row)
    for j in range(nz):
        for i in range(ny):
            bm.faces.new([grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "_mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    link_to_col(obj, col_name)
    obj.data.materials.append(mat)
    for p in obj.data.polygons:
        p.use_smooth = True
    sol = obj.modifiers.new("Solidify", "SOLIDIFY")
    sol.thickness = 0.004
    return obj


def setup_golden_twilight_world(scene, elev_deg=11.0, rot_deg=-105.0, sun_int=0.35, bg_str=0.40):
    world = bpy.data.worlds.new("QVilla_Twilight_Ceilings")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sky_type = "NISHITA"
    sky.sun_disc = True
    sky.sun_size = math.radians(1.6)
    sky.sun_intensity = sun_int
    sky.sun_elevation = math.radians(elev_deg)
    sky.sun_rotation = math.radians(rot_deg)
    sky.altitude = 20.0
    sky.air_density = 1.4
    sky.dust_density = 1.8
    sky.ozone_density = 1.6
    bg.inputs["Strength"].default_value = bg_str
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])


def add_fill_light(name, loc, sx, sy, energy, color=(1.0, 0.90, 0.78), col_name="09_Cameras_AnhSang"):
    ldata = bpy.data.lights.new(name, type="AREA")
    ldata.shape = "RECTANGLE"
    ldata.size = sx
    ldata.size_y = sy
    ldata.energy = energy
    ldata.color = color
    lobj = bpy.data.objects.new(name, ldata)
    lobj.location = loc
    link_to_col(lobj, col_name)
    return lobj


def add_ceiling_cam(name, pos, target, lens_mm, level_horizon=True, shift_y=0.0, col_name="09_Cameras_AnhSang"):
    cdata = bpy.data.cameras.new(name)
    cdata.sensor_width = 36.0
    cdata.lens = lens_mm
    cdata.clip_start = 0.05
    cdata.clip_end = 120.0
    cobj = bpy.data.objects.new(name, cdata)
    cobj.location = Vector(pos)
    link_to_col(cobj, col_name)
    vec = Vector(target) - Vector(pos)
    if level_horizon:
        flat = Vector((vec.x, vec.y, 0.0))
        cobj.rotation_euler = flat.to_track_quat("-Z", "Y").to_euler()
        cdata.shift_y = shift_y
    else:
        cobj.rotation_euler = vec.to_track_quat("-Z", "Y").to_euler()
    return cobj


# =============================================================================
# 4. FLOOR 1 BUILDER (PA1 & PA2)
# =============================================================================
def build_t1(pa, args):
    os.environ["LIVING_CENTERED"] = "1"
    import build_qvilla_tang1 as t1
    t1.COLLECTIONS.clear()
    t1.MATS.clear()
    scene = t1.reset_scene()
    t1.init_materials()
    ensure_extra_materials(t1.MATS)
    mats = t1.MATS

    # Build real Q-Villa T1 architecture & interiors (skip legacy ceiling/MEP!)
    t1.build_architecture_shell()
    t1.build_living_and_foyer()
    t1.build_dining_and_kitchen()
    t1.build_ongba_wc01_sansau()
    t1.build_landscape()

    C4 = "04_TranThachCao_Den_DH"
    C9 = "09_Cameras_AnhSang"

    # Rebuild V1 West curtain pelmet (250mm deep: X=0.125..0.375) + glowing 3000K wash + pleated curtains
    box_bounds("Pelmet_V1_Top", 0.08, 0.39, 2.75, 7.42, 3.55, 3.65, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("Pelmet_V1_Lip", 0.355, 0.378, 2.75, 7.42, 3.40, 3.55, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("Pelmet_V1_LED", 0.24, 0.27, 2.88, 7.34, 3.525, 3.545, mats["LED_3000K_Wash"], C4)
    add_fill_light("Wash_V1_Curtain", (0.25, 5.10, 3.48), 0.14, 3.80, 42.0, (1.0, 0.80, 0.50), C9)
    add_pleated_curtain_local("Curtain_V1_Sheer", 0.19, 3.05, 7.22, 0.015, 3.50, 0.020, 18, mats["Curtain_Sheer_Voile"], C4)
    add_pleated_curtain_local("Curtain_V1_Blackout_N", 0.28, 6.45, 7.32, 0.015, 3.50, 0.028, 6, mats["Curtain_Drapery_Greige"], C4)
    add_pleated_curtain_local("Curtain_V1_Blackout_S", 0.28, 2.95, 3.65, 0.015, 3.50, 0.028, 5, mats["Curtain_Drapery_Greige"], C4)

    # San Sau Skylight Roof
    box_bounds("SanSau_Skylight_Glass", 12.01, 14.05, 0.02, 7.85, 3.14, 3.16, mats["Glass_Clear_Arch"], C4)
    for ry in [0.9, 2.3, 3.7, 5.1, 6.5]:
        box_bounds(f"SanSau_Rafter_{ry:.1f}", 12.01, 14.00, ry - 0.03, ry + 0.03, 3.06, 3.14, mats["Alu_Anodized_Black"], C4)

    # --- PHÒNG KHÁCH T1 (X=0.375..4.605, Y=2.92..7.375, +3.400m) ---
    liv_cx, liv_cy = 2.505, 5.02
    if pa == "PA1":
        # PA 1: Trần Giật Cấp Hở Bo Cong Vát 3D (R140, +3.400 -> +3.580m, nẹp ron đen 10mm chân vành cong)
        add_pa1_3d_curved_cove(
            "T1_PK_PA1", 0.375, 4.605, 2.92, 7.375,
            liv_cx, liv_cy, ow=2.70, od=2.60, r_corner=0.48,
            z_low=3.40, z_high=3.58, r_cove=0.14,
            mats=mats, col_name=C4, light_col=C9, cove_energy=28.0
        )
        fan_z = 3.58
    else:
        # PA 2: Trần Bay Thả Nổi / Đồng Cốt (+3.400m, khe sáng trắng 160mm, ron đen 15mm góc 90° lùi 140mm)
        add_pa2_flush_floating_ceiling(
            "T1_PK_PA2", 0.375, 4.605, 2.92, 7.375,
            liv_cx, liv_cy, ow=2.96, od=2.86, r_corner=0.60,
            z_ceil=3.40, moat_w=0.16, moat_depth=0.15, reveal_inset=0.14,
            mats=mats, col_name=C4, light_col=C9, moat_energy=26.0, reveal_w=0.015
        )
        fan_z = 3.40

    # Panasonic 5-blade Ø1.50m matte-black fan — NO LED DISC!
    add_panasonic_fan_no_led("Fan_Living", liv_cx, liv_cy, fan_z, mats, col_name=C4, drop_len=0.34 if pa == "PA1" else 0.28)

    # Exact 12 × Φ75 4000K downlights on flat +3.400m perimeter (clears F01_RightCab & G1-G4!)
    x_cols = [0.675, 1.895, 3.115, 4.335]
    y_rows = [3.22, 4.42, 5.62, 6.82]
    spot_idx = 0
    for y in y_rows:
        for x in x_cols:
            if y in (4.42, 5.62) and x in (1.895, 3.115):
                continue  # skip inside central ceiling aperture!
            tilt = (2.50, 5.25, 0.45) if (y in (4.42, 5.62) and x in (0.675, 4.335)) else None
            add_recessed_downlight(
                f"T1_PK_DL_{spot_idx}", x, y, 3.40,
                radius_cut=0.0375, kelvin_mat_key="LED_4000K_Spot",
                spot_energy=58.0 if tilt else 42.0,
                spot_color=(1.0, 0.93, 0.84),
                spot_deg=34.0 if tilt else 56.0,
                tilt_target=tilt, mats=mats, col_name=C4, light_col=C9
            )
            spot_idx += 1

    # Exact G1-G4 (150×1000mm) centered symmetrically between 1200mm lamp pairs (100mm clearance each end!)
    for gname, gx, gy in [
        ("G1_RAG1", 0.675, 6.22), ("G2_RAG2", 0.675, 3.82),
        ("G3_SAG1", 4.335, 6.22), ("G4_SAG2", 4.335, 3.82),
    ]:
        add_linear_ac_grille(gname, gx, gy, 3.40, 0.15, 1.00, orient="Y", mats=mats, col_name=C4)

    # --- TIỀN SẢNH (X=1.20..3.66, Y=0.125..2.92, +3.400m) ---
    box_bounds("T1_Ceil_Foyer", 1.20, 3.66, 0.125, 2.92, 3.40, 3.46, mats["Gypsum_Ceiling_Pure"], C4)
    for fi, fy in enumerate([1.05, 1.80, 2.55]):
        add_recessed_downlight(f"T1_Foy_DL_{fi}", 2.43, fy, 3.40, 0.0375, "LED_4000K_Spot", 36.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)

    # --- BÀN ĂN & BẾP (X=4.605..11.885, Y=2.92..7.725, +3.400m) ---
    box_bounds("T1_Ceil_DiningKitchen", 4.605, 11.885, 2.92, 7.725, 3.40, 3.46, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("Kitchen_Bulkhead_2800", 6.91, 11.89, 7.125, 7.725, 2.80, 3.40, mats["Gypsum_Ceiling_Pure"], C4)
    # Also close South WC-01 ceiling
    box_bounds("T1_Ceil_WC01", 6.12, 8.80, 0.125, 2.92, 3.40, 3.46, mats["Gypsum_Ceiling_Pure"], C4)

    # Dining Panasonic Fan (NO LED!) + 2×2 Dining Φ75 4000K
    add_panasonic_fan_no_led("Fan_Dining", 6.05, 5.05, 3.40, mats, col_name=C4, drop_len=0.28)
    for di, (dx, dy) in enumerate([(5.35, 4.19), (6.75, 4.19), (5.35, 5.91), (6.75, 5.91)]):
        add_recessed_downlight(f"T1_Din_DL_{di}", dx, dy, 3.40, 0.0375, "LED_4000K_Spot", 44.0, (1.0, 0.93, 0.84), 54.0, None, mats, C4, C9)

    # G5 (SAG) & G6 (RAG) 150×1000mm (exact ĐH-01: 1100mm south of North wall 7.725 -> center 6.125, 2400mm c/c)
    add_linear_ac_grille("G5_SAG3", 7.65, 6.125, 3.40, 0.15, 1.00, orient="Y", mats=mats, col_name=C4)
    add_linear_ac_grille("G6_RAG3", 10.05, 6.125, 3.40, 0.15, 1.00, orient="Y", mats=mats, col_name=C4)

    # Kitchen 04 × Φ75 4000K (Y=6.82, clears bulkhead & G5/G6) + Island/Corridor Φ75
    for ki, kx in enumerate([7.40, 8.60, 9.80, 11.00]):
        add_recessed_downlight(f"T1_Kit_DL_{ki}", kx, 6.82, 3.40, 0.0375, "LED_4000K_Spot", 48.0, (1.0, 0.93, 0.84), 58.0, None, mats, C4, C9)
    for hi, (hx, hy) in enumerate([(5.35, 3.22), (6.85, 3.22), (8.05, 3.55), (8.85, 5.15), (10.60, 5.15), (11.35, 5.15)]):
        add_recessed_downlight(f"T1_Hall_DL_{hi}", hx, hy, 3.40, 0.0375, "LED_4000K_Spot", 36.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)

    # --- PHÒNG NGỦ ÔNG BÀ (Video 1 Floating Ceiling R450, +3.130m upper -> +2.980m floating slab) ---
    add_bedroom_floating_slab(
        "T1_OngBa_Bay", 8.88, 11.885, 0.125, 3.92,
        9.08, 11.68, 0.32, 3.18, r_corner=0.45,
        z_upper=3.13, z_float=2.98, mats=mats, col_name=C4, light_col=C9, glow_energy=22.0
    )
    add_pleated_curtain_local("Curtain_S1B_Sheer", 11.79, 0.88, 3.85, 0.015, 3.13, 0.022, 14, mats["Curtain_Sheer_Voile"], C4)
    box_bounds("Pelmet_S1B_LED", 11.75, 11.78, 0.88, 3.85, 3.10, 3.12, mats["LED_3000K_Wash"], C4)
    for oi, (ox, oy) in enumerate([(9.55, 0.85), (11.15, 0.85), (9.55, 2.75), (11.15, 2.75), (10.35, 2.75)]):
        add_recessed_downlight(f"T1_OB_DL_{oi}", ox, oy, 2.98, 0.0375, "LED_4000K_Spot", 36.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
    for mi, mx in enumerate([10.275, 10.425]):
        add_recessed_downlight(f"T1_OB_Mini_{mi}", mx, 1.55, 2.98, 0.0225, "LED_4000K_Spot", 24.0, (1.0, 0.93, 0.84), 48.0, None, mats, C4, C9)

    # Lighting: warm golden twilight sky so ALL indirect LED coves + black reveals pop clearly!
    setup_golden_twilight_world(scene, elev_deg=11.0, rot_deg=-104.0, sun_int=0.35, bg_str=0.40)
    add_fill_light("SoftBounce_Living", (2.50, 5.10, 1.80), 2.4, 2.4, 24.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_Dining", (6.50, 5.15, 2.10), 2.2, 2.0, 22.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_Kitchen", (9.60, 6.20, 2.20), 3.0, 1.4, 28.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_OngBa", (10.35, 1.75, 1.75), 1.8, 1.8, 22.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("Fill_Kitchen_Under", (9.20, 7.42, 1.44), 3.0, 0.20, 28.0, (1.0, 0.82, 0.56), C9)

    set_cycles_settings(scene, samples=args.samples, res_x=args.res_x, res_y=args.res_y, exposure=0.18)

    # Cameras
    if pa == "PA1":
        cams = [
            ("t1_pk_pa1_goc1_chinhdien", (2.50, 2.98, 1.24), (2.50, 7.20, 2.55), 15.0, True, 0.16),
            ("t1_pk_pa1_goc2_cheo_bep", (0.72, 3.25, 1.24), (4.60, 6.25, 2.45), 14.5, True, 0.16),
            ("t1_pk_pa1_goc3_can_canh", (3.20, 3.85, 1.52), (1.18, 6.25, 3.44), 25.0, False, 0.0),
        ]
        blend_name = "QVilla_T1_PA1_VatCong3D.blend"
    else:
        cams = [
            ("t1_pk_pa2_goc1_chinhdien", (2.50, 2.98, 1.24), (2.50, 7.20, 2.55), 15.0, True, 0.16),
            ("t1_pk_pa2_goc2_cheo_bep", (0.72, 3.25, 1.24), (4.60, 6.25, 2.45), 14.5, True, 0.16),
            ("t1_pk_pa2_goc3_can_canh", (3.20, 3.85, 1.52), (1.18, 6.25, 3.44), 25.0, False, 0.0),
            ("t1_ongba_pa2_tranbay", (9.16, 3.04, 1.18), (10.55, 0.90, 2.35), 15.0, True, 0.17),
            ("t1_an_bep_sanh_phang", (4.42, 3.45, 1.22), (8.90, 6.40, 2.45), 14.5, True, 0.16),
        ]
        blend_name = "QVilla_T1_PA2_TranBay.blend"

    cam_objs = {c[0]: add_ceiling_cam(*c, col_name=C9) for c in cams}
    scene.camera = cam_objs[cams[0][0]]

    if not args.skip_save:
        bpy.ops.file.pack_all()
        bpath = os.path.join(BDIR, blend_name)
        bpy.ops.wm.save_as_mainfile(filepath=bpath)
        print("SAVED BLEND:", bpath)

    only_set = set(s.strip() for s in args.only.split(",") if s.strip())
    for cname in cam_objs:
        if only_set and cname not in only_set:
            continue
        scene.camera = cam_objs[cname]
        out_png = os.path.join(OUT_DIR, f"{cname}.png")
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print("RENDERED:", out_png)


# =============================================================================
# 5. FLOOR 2 BUILDER (PA1 & PA2)
# =============================================================================
def build_t2(pa, args):
    os.environ["MASTER_WIC_MODE"] = "PA1C1"
    os.environ["MASTER_1TO1_V2"] = "1"
    os.environ["KIDS_1TO1_V2"] = "1"
    os.environ["WIC_SYM_MODE"] = "B"
    import qvilla_common as qc
    import build_qvilla_tang2 as t2
    qc.COLLECTIONS.clear()
    qc.MATS.clear()
    scene = qc.reset_scene(samples=args.samples)
    qc.init_all_materials()
    ensure_extra_materials(qc.MATS)
    mats = qc.MATS

    t2.build_t2_scene(scene)

    C4 = "04_TranThachCao_Den_DH"
    C9 = "09_Cameras_AnhSang"
    clear_collection_objects(C4)
    remove_old_lights_and_cams(C9)

    # Restore D6 curtain pelmet + pleated curtains (Master West L-wall step: X=0.725..0.975, Y=4.35..7.32)
    box_bounds("T2_Pelmet_D6_Top", 0.68, 0.99, 4.35, 7.36, 3.14, 3.20, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("T2_Pelmet_D6_LED", 0.78, 0.81, 4.38, 7.30, 3.115, 3.135, mats["LED_3000K_Wash"], C4)
    add_fill_light("Wash_D6_Curtain", (0.83, 5.85, 3.06), 0.14, 2.50, 34.0, (1.0, 0.80, 0.50), C9)
    add_pleated_curtain_local("Curtain_Master_Sheer", 0.80, 4.36, 7.28, 0.015, 3.10, 0.020, 16, mats["Curtain_Sheer_Voile"], C4)
    add_pleated_curtain_local("Curtain_D6_Greige", 0.91, 4.36, 4.98, 0.015, 3.10, 0.028, 5, mats["Curtain_Drapery_Greige"], C4)

    # WC-02 ceiling (+2.90m)
    box_bounds("T2_Ceil_WC02", 0.125, 3.505, 0.125, 1.74, 2.90, 2.96, mats["Gypsum_Ceiling_Pure"], C4)

    # --- MASTER NGỦ (X=0.975..4.61, Y=4.565..7.375, outer +3.000m clearing Tủ #3 Z=2.98!) ---
    m_cx, m_cy = 2.38, 5.95
    if pa == "PA1":
        add_pa1_3d_curved_cove(
            "T2_Master_PA1", 0.975, 4.61, 4.565, 7.375,
            m_cx, m_cy, ow=1.68, od=1.72, r_corner=0.38,
            z_low=3.00, z_high=3.15, r_cove=0.12,
            mats=mats, col_name=C4, light_col=C9, cove_energy=22.0
        )
    else:
        add_pa2_flush_floating_ceiling(
            "T2_Master_PA2", 0.975, 4.61, 4.565, 7.375,
            m_cx, m_cy, ow=1.92, od=1.94, r_corner=0.45,
            z_ceil=3.00, moat_w=0.15, moat_depth=0.14, reveal_inset=0.125,
            mats=mats, col_name=C4, light_col=C9, moat_energy=22.0, reveal_w=0.015
        )

    # Exact Master Ngủ: G7 (SAG), G8 (RAG) 150×1000mm + 05 Φ75 U-shape + 02 Mini Φ45 (spaced 150mm)
    add_linear_ac_grille("G7_SAG_Master", 1.21, 5.95, 3.00, 0.15, 1.00, orient="Y", mats=mats, col_name=C4)
    add_linear_ac_grille("G8_RAG_Master", 3.55, 5.95, 3.00, 0.15, 1.00, orient="Y", mats=mats, col_name=C4)
    for idx, (lx, ly) in enumerate([(1.21, 7.02), (1.21, 4.92), (2.38, 4.92), (3.55, 4.92), (3.55, 7.02)]):
        add_recessed_downlight(f"T2_Mas_DL_{idx}", lx, ly, 3.00, 0.0375, "LED_4000K_Spot", 38.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
    # 02 Mini Φ45 centered on upper ceiling (PA1: +3.15, PA2: +3.00!)
    z_mas_mini = 3.15 if pa == "PA1" else 3.00
    for mi, mx in enumerate([2.305, 2.455]):
        add_recessed_downlight(f"T2_Mas_Mini_{mi}", mx, 5.95, z_mas_mini, 0.0225, "LED_4000K_Spot", 26.0, (1.0, 0.93, 0.84), 46.0, None, mats, C4, C9)

    # --- MASTER THAY ĐỒ (WIC, X=0.125..3.505, Y=1.74..4.565, +3.000m) ---
    wx, wy = 1.815, 3.26
    add_ceiling_slab_with_circle("T2_Ceil_WIC", 0.125, 3.505, 1.74, 4.565, 3.00, 3.06, wx, wy, 0.495, mats["Gypsum_Ceiling_Pure"], C4)
    add_compact_barrisol_800("T2_WIC_Barrisol800", wx, wy, 3.00, mats, col_name=C4, light_col=C9)
    # G9 & G10 (150×800mm) symmetric flanking Ø800mm Barrisol
    add_linear_ac_grille("G9_SAG_WIC", 0.68, 3.26, 3.00, 0.15, 0.80, orient="Y", mats=mats, col_name=C4)
    add_linear_ac_grille("G10_RAG_WIC", 2.95, 3.26, 3.00, 0.15, 0.80, orient="Y", mats=mats, col_name=C4)
    # EXACT 2×3 = 06 L18 Φ75 4000K (ZERO West vanity ceiling lamp — mirror LED L19 instead!)
    li = 0
    for ly in [2.56, 3.98]:
        for lx in [0.72, 1.815, 2.91]:
            add_recessed_downlight(f"T2_WIC_L18_{li}", lx, ly, 3.00, 0.0375, "LED_4000K_Spot", 36.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
            li += 1
    # Subtle 450×450mm access panel hairline frame in East walkway corner
    add_sharp_rect_reveal("T2_WIC_AccessPanel", 3.12, 4.18, 0.45, 0.45, 0.005, 3.00, 0.006, mats["Reveal_Matte_Black"], C4)
    # WIC cove LED over South wardrobes
    box_bounds("T2_WIC_CoveLED_S", 0.16, 3.46, 2.34, 2.37, 2.985, 2.998, mats["LED_3000K_Wash"], C4)
    # Venetian blinds under S4 window
    for bz_i in range(28):
        bz = 0.85 + bz_i * 0.072
        box_bounds(f"T2_S4_Blind_{bz_i}", 0.045, 0.085, 2.78, 3.97, bz, bz + 0.018, mats["Alu_Anodized_Black"], C4)

    # --- PN1 (X=6.78..11.885, Y=4.56..7.725, Video 1 floating R450, +3.130 -> +2.980m) ---
    add_bedroom_floating_slab(
        "T2_PN1_Bay", 6.78, 11.885, 4.56, 7.725,
        7.70, 11.68, 5.06, 7.52, r_corner=0.45,
        z_upper=3.13, z_float=2.98, mats=mats, col_name=C4, light_col=C9, glow_energy=24.0
    )
    add_pleated_curtain_local("Curtain_PN1_Sheer", 11.80, 5.08, 7.12, 0.015, 3.13, 0.020, 12, mats["Curtain_Sheer_Voile"], C4)
    for pi, (px, py) in enumerate([(8.20, 5.52), (9.65, 5.52), (11.15, 5.52), (8.20, 7.08), (11.15, 7.08)]):
        add_recessed_downlight(f"T2_PN1_DL_{pi}", px, py, 2.98, 0.0375, "LED_4000K_Spot", 38.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
    for mi, mx in enumerate([9.575, 9.725]):
        add_recessed_downlight(f"T2_PN1_Mini_{mi}", mx, 6.42, 2.98, 0.0225, "LED_4000K_Spot", 24.0, (1.0, 0.93, 0.84), 48.0, None, mats, C4, C9)

    # --- PN2 (X=8.88..11.885, Y=0.125..4.42, Video 1 floating R450, +3.130 -> +2.980m) ---
    add_bedroom_floating_slab(
        "T2_PN2_Bay", 8.88, 11.885, 0.125, 4.42,
        9.08, 11.68, 0.32, 3.68, r_corner=0.45,
        z_upper=3.13, z_float=2.98, mats=mats, col_name=C4, light_col=C9, glow_energy=22.0
    )
    add_pleated_curtain_local("Curtain_PN2_Sheer", 11.80, 0.85, 3.85, 0.015, 3.13, 0.020, 14, mats["Curtain_Sheer_Voile"], C4)
    for pi, (px, py) in enumerate([(9.55, 0.85), (11.15, 0.85), (9.55, 3.12), (11.15, 3.12)]):
        add_recessed_downlight(f"T2_PN2_DL_{pi}", px, py, 2.98, 0.0375, "LED_4000K_Spot", 38.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
    for mi, mx in enumerate([10.225, 10.375]):
        add_recessed_downlight(f"T2_PN2_Mini_{mi}", mx, 1.85, 2.98, 0.0225, "LED_4000K_Spot", 24.0, (1.0, 0.93, 0.84), 48.0, None, mats, C4, C9)

    # --- HÀNH LANG T2 & PANTRY D7A (+3.130m flat) ---
    box_bounds("T2_Ceil_Hall", 3.505, 8.88, 2.88, 4.565, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("T2_Ceil_Pantry", 4.61, 6.78, 4.565, 7.50, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    for hi, hx in enumerate([4.55, 6.18, 7.80]):
        add_recessed_downlight(f"T2_Hall_DL_{hi}", hx, 3.68, 3.13, 0.0375, "LED_4000K_Spot", 38.0, (1.0, 0.93, 0.84), 58.0, None, mats, C4, C9)
    add_recessed_downlight("T2_Pantry_DL", 5.70, 5.55, 3.13, 0.0375, "LED_4000K_Spot", 48.0, (1.0, 0.93, 0.84), 60.0, None, mats, C4, C9)

    # Golden twilight lighting
    setup_golden_twilight_world(scene, elev_deg=11.0, rot_deg=-104.0, sun_int=0.32, bg_str=0.38)
    add_fill_light("SoftBounce_Master", (2.40, 5.95, 1.75), 2.0, 2.0, 22.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_WIC", (1.82, 3.26, 1.65), 1.8, 1.6, 20.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_PN1", (9.65, 6.20, 1.75), 2.4, 2.0, 24.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_PN2", (10.35, 2.00, 1.75), 2.0, 2.0, 22.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_Hall", (6.15, 3.65, 2.05), 2.8, 1.2, 22.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_Pantry", (5.70, 5.55, 2.15), 1.8, 1.8, 36.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_WC02", (1.82, 0.92, 2.40), 1.6, 1.0, 32.0, (1.0, 0.92, 0.82), C9)

    set_cycles_settings(scene, samples=args.samples, res_x=args.res_x, res_y=args.res_y, exposure=0.22)

    if pa == "PA1":
        cams = [
            ("t2_master_pa1_goc1_vachbay", (3.68, 4.78, 1.20), (2.00, 6.85, 2.30), 14.5, True, 0.16),
            ("t2_master_pa1_goc2_can_canh", (3.22, 5.10, 1.48), (1.42, 6.45, 3.04), 24.0, False, 0.0),
        ]
        blend_name = "QVilla_T2_PA1_VatCong3D.blend"
    else:
        cams = [
            ("t2_master_pa2_goc1_vachbay", (3.68, 4.78, 1.20), (2.00, 6.85, 2.30), 14.5, True, 0.16),
            ("t2_master_pa2_goc2_can_canh", (3.22, 5.10, 1.48), (1.42, 6.45, 3.04), 24.0, False, 0.0),
            ("t2_pn1_pa2_tranbay", (7.78, 5.05, 1.18), (10.30, 6.55, 2.38), 15.0, True, 0.17),
            ("t2_pn2_pa2_tranbay", (9.12, 3.55, 1.18), (10.55, 0.85, 2.38), 15.0, True, 0.17),
            ("t2_wic_barrisol_800", (3.06, 4.06, 1.20), (1.58, 2.65, 2.62), 13.5, False, 0.0),
            ("t2_hanhlang_thongtang", (8.25, 3.45, 1.24), (4.20, 3.05, 2.38), 16.0, True, 0.16),
        ]
        blend_name = "QVilla_T2_PA2_TranBay.blend"

    cam_objs = {c[0]: add_ceiling_cam(*c, col_name=C9) for c in cams}
    scene.camera = cam_objs[cams[0][0]]

    if not args.skip_save:
        bpy.ops.file.pack_all()
        bpath = os.path.join(BDIR, blend_name)
        bpy.ops.wm.save_as_mainfile(filepath=bpath)
        print("SAVED BLEND:", bpath)

    only_set = set(s.strip() for s in args.only.split(",") if s.strip())
    for cname in cam_objs:
        if only_set and cname not in only_set:
            continue
        scene.camera = cam_objs[cname]
        out_png = os.path.join(OUT_DIR, f"{cname}.png")
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print("RENDERED:", out_png)


# =============================================================================
# 6. FLOOR 3 BUILDER (PA1 & PA2)
# =============================================================================
def build_t3(pa, args):
    os.environ["OFFICE_1TO1_V2"] = "1"
    import qvilla_common as qc
    import build_qvilla_tang3 as t3
    qc.COLLECTIONS.clear()
    qc.MATS.clear()
    scene = qc.reset_scene(samples=args.samples)
    qc.init_all_materials()
    ensure_extra_materials(qc.MATS)
    mats = qc.MATS

    t3.build_t3_scene(scene)

    C4 = "04_TranThachCao_Den_DH"
    C9 = "09_Cameras_AnhSang"
    clear_collection_objects(C4)
    remove_old_lights_and_cams(C9)

    # Restore curtains
    add_pleated_curtain_local("Curtain_Office_Sheer", 0.18, 4.65, 6.95, 0.015, 3.13, 0.020, 14, mats["Curtain_Sheer_Voile"], C4)
    add_pleated_curtain_local("Curtain_Altar_Sheer", 11.80, 5.10, 7.12, 0.015, 3.13, 0.020, 12, mats["Curtain_Sheer_Voile"], C4)
    add_pleated_curtain_local("Curtain_PN3_Sheer", 11.80, 0.85, 3.85, 0.015, 3.13, 0.020, 14, mats["Curtain_Sheer_Voile"], C4)

    # --- PHÒNG LÀM VIỆC ĐÔI PA T3-A (X=0.125..3.50, Y=0.125..4.42, FLAT +3.130m, 0% 48V TRACK!) ---
    box_bounds("T3_Ceil_Office", 0.08, 3.56, 0.125, 4.46, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    # EXACT 3×3 = 09 × Φ75 5000K crisp neutral-daylight recessed downlights!
    oi = 0
    for oy in [1.12, 2.40, 3.68]:
        for ox in [0.90, 1.82, 2.74]:
            add_recessed_downlight(
                f"T3_Off_5000K_{oi}", ox, oy, 3.13, 0.0375,
                "LED_5000K_Spot", 48.0, (0.91, 0.96, 1.0), 60.0, None, mats, C4, C9
            )
            oi += 1

    # --- NW LOUNGE & HÀNH LANG T3 (FLAT +3.130m) ---
    box_bounds("T3_Ceil_Lounge", 0.08, 4.66, 4.46, 7.42, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("T3_Ceil_Hall", 3.56, 8.88, 2.88, 4.56, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    box_bounds("T3_Ceil_D7A", 4.66, 6.86, 4.46, 7.50, 3.13, 3.19, mats["Gypsum_Ceiling_Pure"], C4)
    for lx, ly in [(1.50, 5.95), (3.20, 5.95), (5.70, 5.55), (4.55, 3.68), (6.18, 3.68), (7.80, 3.68)]:
        add_recessed_downlight(f"T3_LH_DL_{lx:.1f}_{ly:.1f}", lx, ly, 3.13, 0.0375, "LED_4000K_Spot", 36.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)

    # --- PHÒNG THỜ (X=6.90..11.885, Y=4.56..7.725, outer +3.000m, Altar centered X=9.40) ---
    a_cx, a_cy = 9.40, 6.14
    if pa == "PA1":
        add_pa1_3d_curved_cove(
            "T3_Altar_PA1", 6.90, 11.885, 4.56, 7.725,
            a_cx, a_cy, ow=2.56, od=1.74, r_corner=0.38,
            z_low=3.00, z_high=3.15, r_cove=0.12,
            mats=mats, col_name=C4, light_col=C9, cove_energy=24.0
        )
    else:
        add_pa2_flush_floating_ceiling(
            "T3_Altar_PA2", 6.90, 11.885, 4.56, 7.725,
            a_cx, a_cy, ow=2.84, od=1.96, r_corner=0.45,
            z_ceil=3.00, moat_w=0.15, moat_depth=0.14, reveal_inset=0.13,
            mats=mats, col_name=C4, light_col=C9, moat_energy=13.0, reveal_w=0.015
        )
    # 08 perimeter Φ75 4000K in Phòng Thờ
    for ai, (ax, ay) in enumerate([
        (7.55, 7.25), (9.40, 7.25), (11.25, 7.25),
        (7.55, 6.14), (11.25, 6.14),
        (7.55, 4.95), (9.40, 4.95), (11.25, 4.95),
    ]):
        add_recessed_downlight(f"T3_Alt_DL_{ai}", ax, ay, 3.00, 0.0375, "LED_4000K_Spot", 40.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)

    # --- PN3 (X=8.88..11.885, Y=0.125..4.42, Video 1 floating R450, +3.130 -> +2.980m) ---
    add_bedroom_floating_slab(
        "T3_PN3_Bay", 8.88, 11.885, 0.125, 4.42,
        9.08, 11.68, 0.32, 3.66, r_corner=0.45,
        z_upper=3.13, z_float=2.98, mats=mats, col_name=C4, light_col=C9, glow_energy=22.0
    )
    for pi, (px, py) in enumerate([(9.55, 0.85), (11.15, 0.85), (9.55, 3.12), (11.15, 3.12)]):
        add_recessed_downlight(f"T3_PN3_DL_{pi}", px, py, 2.98, 0.0375, "LED_4000K_Spot", 38.0, (1.0, 0.93, 0.84), 56.0, None, mats, C4, C9)
    for mi, mx in enumerate([10.225, 10.375]):
        add_recessed_downlight(f"T3_PN3_Mini_{mi}", mx, 1.85, 2.98, 0.0225, "LED_4000K_Spot", 24.0, (1.0, 0.93, 0.84), 48.0, None, mats, C4, C9)

    # Golden twilight lighting
    setup_golden_twilight_world(scene, elev_deg=11.0, rot_deg=-104.0, sun_int=0.32, bg_str=0.38)
    add_fill_light("SoftBounce_Altar", (9.40, 6.10, 1.75), 2.4, 2.0, 24.0, (1.0, 0.93, 0.84), C9)
    add_fill_light("SoftBounce_Office", (1.82, 2.35, 1.75), 2.0, 2.4, 20.0, (0.94, 0.97, 1.0), C9)
    add_fill_light("SoftBounce_PN3", (10.35, 2.00, 1.75), 2.0, 2.0, 22.0, (1.0, 0.93, 0.84), C9)

    set_cycles_settings(scene, samples=args.samples, res_x=args.res_x, res_y=args.res_y, exposure=0.22)

    if pa == "PA1":
        cams = [
            ("t3_phongtho_pa1", (7.22, 4.88, 1.22), (9.65, 7.15, 2.35), 15.0, True, 0.16),
        ]
        blend_name = "QVilla_T3_PA1_VatCong3D.blend"
    else:
        cams = [
            ("t3_phongtho_pa2", (7.22, 4.88, 1.22), (9.65, 7.15, 2.35), 15.0, True, 0.16),
            ("t3_pn3_pa2_tranbay", (9.12, 3.55, 1.18), (10.55, 0.85, 2.38), 15.0, True, 0.17),
            ("t3_lamviec_phang_9den", (2.22, 4.18, 1.22), (1.42, 0.85, 2.35), 14.5, True, 0.16),
        ]
        blend_name = "QVilla_T3_PA2_TranBay.blend"

    cam_objs = {c[0]: add_ceiling_cam(*c, col_name=C9) for c in cams}
    scene.camera = cam_objs[cams[0][0]]

    if not args.skip_save:
        bpy.ops.file.pack_all()
        bpath = os.path.join(BDIR, blend_name)
        bpy.ops.wm.save_as_mainfile(filepath=bpath)
        print("SAVED BLEND:", bpath)

    only_set = set(s.strip() for s in args.only.split(",") if s.strip())
    for cname in cam_objs:
        if only_set and cname not in only_set:
            continue
        scene.camera = cam_objs[cname]
        out_png = os.path.join(OUT_DIR, f"{cname}.png")
        scene.render.filepath = out_png
        bpy.ops.render.render(write_still=True)
        print("RENDERED:", out_png)


def main():
    args = parse_args()
    floors = ["T1", "T2", "T3"] if args.floor == "ALL" else [args.floor]
    pas = ["PA1", "PA2"] if args.pa == "ALL" else [args.pa]
    for fl in floors:
        for pa in pas:
            print(f"\n=== BUILDING {fl} {pa} ===")
            if fl == "T1":
                build_t1(pa, args)
            elif fl == "T2":
                build_t2(pa, args)
            elif fl == "T3":
                build_t3(pa, args)


if __name__ == "__main__":
    main()

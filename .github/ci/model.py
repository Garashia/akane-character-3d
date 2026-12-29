"""Check the published character without rebuilding the Blender project."""
import json
import struct
from pathlib import Path

model = Path("docs/model")
metadata = json.loads((model / "akane.json").read_bytes())
for key in ("version", "materials", "bones", "expressions", "clips"):
    if not metadata.get(key):
        raise ValueError(f"Missing or empty akane.json field: {key}")

path = model / "akane.glb"
with path.open("rb") as f:
    magic, version, size, length, kind = struct.unpack("<4sIII4s", f.read(20))
    if (magic, version, size) != (b"glTF", 2, path.stat().st_size):
        raise ValueError(f"{path}: invalid GLB header or file length")
    if kind != b"JSON" or length % 4 or not 0 < length <= size - 20:
        raise ValueError(f"{path}: invalid GLB JSON chunk")
    scene = json.loads(f.read(length))
if scene["asset"]["version"] != "2.0" or not scene.get("meshes") or not scene.get("nodes"):
    raise ValueError(f"{path}: expected a glTF 2.0 scene with geometry")
print(f"{path}: {len(scene['meshes'])} meshes, {len(metadata['clips'])} motion clips")

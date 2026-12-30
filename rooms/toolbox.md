# Room toolbox

What we can and can't use when building rooms for HQ-30.

## Works in a room file today

- **Surfaces the game draws for us.** Each face can carry one of seven finishes: wood, stone, brushed iron, rust, cloth, leather, fur. They add detail without adding shapes or pictures. Used in the comic room for the floor, ceiling, stall (wood) and the teal wall (iron). Stone looked dirty against flat comic colours, but should suit a realistic room.
- **Ceiling beams.** Three shallow beams give the ceiling real depth for a few dozen shapes.
- **Posts beside the way out.** They must stand more than 1.3 m either side of the middle.
- **Recessed picture boxes.** Put the scene behind the wall, line the sides, and stack flat layers inside.
- **Light switches.** A thin sheet of light turns by a hair and comes out through the wall all at once.
- **Up to three lamps**, one of them able to flicker like a flame.

## Not possible in a room file

- **Cladding the entrance passage.** The passage belongs to the game, and anything outside the room itself is refused.
- **A lintel or ceiling over the entrance.** That space is kept clear, up to the ceiling.
- **Full-size photo textures and custom window scenes.** Pictures share a small budget of 65,536 dots per room.

HQ-21 has these because it is built into the game's own code, with its own drawing program. Lining its passage takes brick above, boards below, a rail between them, and timber posts with ceiling beams every couple of metres.

## Limits

8,000 triangles, 131,072 bytes packed, 48 parts, 24 meshes, 16 pictures, 3 lamps.

## The numbers on the comic market's sign

`.github/workflows/update-sign.yml` redraws them every morning at 08:35 in South Africa, only while the comic market is live. `sign/room.json` is that room before packing: after changing the room, replace that file too, or the next update brings the old room back.

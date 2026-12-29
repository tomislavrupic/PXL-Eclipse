# PXL Eclipse · 0.2.1

For Apple Silicon Macs on macOS 12 and later. Open **PXL Eclipse.app** to play. The included AU is a MIDI-controlled audio effect. The VST3 is an audio effect with MIDI input. Either plug-in accepts mono or stereo, with the same number of output channels.

## First minute

1. **Play the image.** Click and hold a planet. Sweep across the luminous tentacles at the bottom, moving lower for louder notes. The little dials immediately above the tentacles play the 24 planets in order. Drag a dial vertically to change the planet's mass.
2. **Hear a repeating pattern.** Click Input to switch to Glass or choose Glass Lattice in the preset menu. Turn on Orbit. The golden sweep shows the clock. Each planet owns 16 steps. Paint them by tracing the numbered lights around the green circle. Drag from an active step to erase. The smaller dots show the other planets. Use the arrows beside Pitch to rotate just this planet's pattern. Shift-click Clear empties the entire grid.
3. **Play a recording.** In the app, drop a mono or stereo file of up to five minutes and 128 MiB decoded. Press Play and choose Input. In a DAW feed the plug-in audio directly. Click the blue centre to freeze the capture. A second click resumes recording. With an empty capture, manual notes play glass tones. Automatic notes wait for input unless Glass is selected.
4. **Move time.** Drag a planet around the centre. Its angle offsets the entire pattern clockwise. Grid snaps that angle to the nearest sixteenth of a turn. Horizontal position pans the result. A planet dragged outside the green line plays shorter fragments with extra repeats. If planets overlap, select one with the Planet arrows and drag its name to pull it free.

The six dials on the edges also shape the animation. Look for individual note flashes, stereo light trails and the way the stream of particles responds to bass, midrange and treble. Hover over the painting for hints or click **?** for the map. Only the standalone app has a transport strip beneath the painting. Click or drag along its time display to seek, and use MIDI there to choose a controller.

## Tide

Click **TIDE** beside the Eclipse logo to switch between the animated painting and the original light trails. Your project remembers the setting. The switch leaves the sound, tempo and automation unchanged.

With Tide on, a kick sends a ripple across the sky. Mids move the painted strands below the planets and bright sounds light their tips. The sequencer hand leaves a wake. Try holding a planet, then changing its direction to reverse the light around it. Freeze cools the gold highlights to blue.

This effect uses the Tidal Clock shader from Tomislav’s PXL VJ Chromatic Core collection, adapted to the original artwork and the instrument’s audio and note activity. All visual processing runs outside the audio callback. The background rests when audio stops. If Metal is unavailable, the original editor runs without the Tide button.

## Performance

- The computer keys ASDFGHJKL, ZXCVBNM and QWERTYUI cover planets 1 through 24 in order. The editor needs keyboard focus. MIDI note numbers 60 through 83 address the same planets. Pitch changes the captured playback ratio or the glass tone relative to middle C.
- Click any marked planet to audition and select it. Ctrl-click toggles the first trigger relative to its angle. Use Forward or Reverse to switch its colour and grain direction. A blue glass voice swells into its note. A red one strikes immediately.
- Drag dials, pitch, mass and BPM vertically. Shift gives finer movement. Double-click to reset. Scroll over a planet to set its mass. Sync follows tempo and quarter-note position when supplied by the host. A stopped host transport pauses automatic notes. Otherwise the local clock runs at the indicated BPM. Dragging BPM switches to Free. Click the beat count to cycle through 1, 2, 4, 8 or 16 quarter notes per turn. Right-click cycles backwards. Space toggles Orbit when the editor has keyboard focus.
- Gravity adds evenly timed secondary grains and sustains glass resonances. Size sets grain length and influences glass tails. Spread scales panning. Scatter uses repeatable offsets in capture position and pan without moving the trigger. Feedback returns a filtered stereo echo every sixteenth note. Mix blends the effect with the source.
- Stop releases on-screen keys and disables Orbit. Tails decay naturally. The power button bypasses the processor and clears the captured sound. Freeze and Glass with Orbit may otherwise play indefinitely. The plug-in reports a finite 45-second tail to hosts, so print extended passages on the timeline.
- Use the preset menu to save or load an .eclipse pattern. The DAW also saves settings with its project. Samples, audio files, current echoes and the contents of the freeze buffer are excluded. Freeze with an empty buffer must be released to record again. The standalone app does not open a microphone or automatically restore a previous session.

## Origins and verification

Tomislav's original image is the surface of the instrument. The build embeds its original PNG. Envelopes, stereo overlap-add and Hermite reading adapt [Mutable Instruments Clouds](https://github.com/pichenettes/eurorack/tree/f4cfa7697095a28d292bff758beb51deb49b5a86/clouds/dsp) by Emilie Gillet, under MIT. Eclipse adds its own orbit scheduler, capture logic, glass voice bank, return path and visual instrument. It does not emulate the full hardware. Third-party notices accompany the binaries.

Engine checks cover deterministic timing, negative timeline positions, reverse playback, freeze, octave shift, pan, held keys, memory allocation and overload. Direct AU factory and VST3 host tests cover mono and stereo at 44.1, 48 and 96 kHz, MIDI, parameter changes, state and bypass. UI tests exercise the map, keyboard, dials, harp, steps, presets and rendering. DAW-specific routing, physical controllers and listening quality remain to be checked.

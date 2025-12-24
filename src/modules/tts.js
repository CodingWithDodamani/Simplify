// Text-to-Speech Module
// Uses Web Speech API for free, browser-based text-to-speech

class TextToSpeech {
    constructor() {
        this.synth = window.speechSynthesis;
        this.utterance = null;
        this.isPlaying = false;
        this.isPaused = false;
        this.voices = [];
        this.currentRate = 1;
        this.currentVoice = null;

        // Load voices
        this.loadVoices();

        // Chrome loads voices asynchronously
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = () => this.loadVoices();
        }
    }

    loadVoices() {
        this.voices = this.synth.getVoices();
        // Prefer English voices
        const englishVoices = this.voices.filter(v => v.lang.startsWith('en'));
        // Try to find a high-quality voice
        this.currentVoice = englishVoices.find(v => v.name.includes('Google') || v.name.includes('Microsoft'))
            || englishVoices[0]
            || this.voices[0];
    }

    getVoices() {
        return this.voices.filter(v => v.lang.startsWith('en'));
    }

    setVoice(voiceName) {
        const voice = this.voices.find(v => v.name === voiceName);
        if (voice) {
            this.currentVoice = voice;
        }
    }

    setRate(rate) {
        this.currentRate = Math.max(0.5, Math.min(2, rate));
        if (this.utterance) {
            // Need to restart with new rate
            const wasPlaying = this.isPlaying;
            if (wasPlaying) {
                this.stop();
                // Rate change takes effect on next speak call
            }
        }
    }

    speak(text, options = {}) {
        return new Promise((resolve, reject) => {
            if (!this.synth) {
                reject(new Error('Text-to-speech not supported in this browser'));
                return;
            }

            // Stop any current speech
            this.stop();

            // Create utterance
            this.utterance = new SpeechSynthesisUtterance(text);
            this.utterance.voice = this.currentVoice;
            this.utterance.rate = this.currentRate;
            this.utterance.pitch = options.pitch || 1;
            this.utterance.volume = options.volume || 1;

            // Event handlers
            this.utterance.onstart = () => {
                this.isPlaying = true;
                this.isPaused = false;
                if (options.onStart) options.onStart();
            };

            this.utterance.onend = () => {
                this.isPlaying = false;
                this.isPaused = false;
                if (options.onEnd) options.onEnd();
                resolve();
            };

            this.utterance.onerror = (event) => {
                this.isPlaying = false;
                this.isPaused = false;
                if (options.onError) options.onError(event);
                reject(event);
            };

            this.utterance.onpause = () => {
                this.isPaused = true;
                if (options.onPause) options.onPause();
            };

            this.utterance.onresume = () => {
                this.isPaused = false;
                if (options.onResume) options.onResume();
            };

            // Speak
            this.synth.speak(this.utterance);
        });
    }

    pause() {
        if (this.isPlaying && !this.isPaused) {
            this.synth.pause();
            this.isPaused = true;
        }
    }

    resume() {
        if (this.isPaused) {
            this.synth.resume();
            this.isPaused = false;
        }
    }

    stop() {
        this.synth.cancel();
        this.isPlaying = false;
        this.isPaused = false;
    }

    toggle() {
        if (this.isPaused) {
            this.resume();
        } else if (this.isPlaying) {
            this.pause();
        }
    }

    getStatus() {
        return {
            isPlaying: this.isPlaying,
            isPaused: this.isPaused,
            rate: this.currentRate,
            voice: this.currentVoice?.name || 'Default'
        };
    }

    // Generate HTML for TTS controls
    getControlsHTML(containerId = 'tts-controls') {
        const voices = this.getVoices();
        const voiceOptions = voices.map(v =>
            `<option value="${v.name}" ${v.name === this.currentVoice?.name ? 'selected' : ''}>${v.name}</option>`
        ).join('');

        return `
            <div id="${containerId}" class="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-100">
                <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path>
                        </svg>
                        <span class="font-semibold text-slate-900">Listen to Text</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button id="tts-play" class="p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors shadow-md">
                            <svg id="tts-play-icon" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>
                            </svg>
                        </button>
                        <button id="tts-stop" class="p-2 bg-slate-200 text-slate-600 rounded-full hover:bg-slate-300 transition-colors">
                            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clip-rule="evenodd"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="text-xs text-slate-600 mb-1 block">Speed</label>
                        <div class="flex items-center gap-2">
                            <input type="range" id="tts-speed" min="0.5" max="2" step="0.1" value="${this.currentRate}" 
                                class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600">
                            <span id="tts-speed-value" class="text-xs font-medium text-slate-700 w-8">${this.currentRate}x</span>
                        </div>
                    </div>
                    <div>
                        <label class="text-xs text-slate-600 mb-1 block">Voice</label>
                        <select id="tts-voice" class="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-lg bg-white focus:ring-2 focus:ring-purple-200 focus:border-purple-500 outline-none">
                            ${voiceOptions || '<option>Default</option>'}
                        </select>
                    </div>
                </div>
                
                <div id="tts-status" class="mt-3 text-xs text-slate-500 text-center hidden">
                    <span class="inline-flex items-center gap-1">
                        <span class="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                        Playing...
                    </span>
                </div>
            </div>
        `;
    }

    // Bind events to the controls
    bindControls(text, options = {}) {
        const playBtn = document.getElementById('tts-play');
        const stopBtn = document.getElementById('tts-stop');
        const speedSlider = document.getElementById('tts-speed');
        const speedValue = document.getElementById('tts-speed-value');
        const voiceSelect = document.getElementById('tts-voice');
        const statusEl = document.getElementById('tts-status');
        const playIcon = document.getElementById('tts-play-icon');

        const updatePlayIcon = (playing, paused) => {
            if (playing && !paused) {
                // Show pause icon
                playIcon.innerHTML = '<path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>';
            } else {
                // Show play icon
                playIcon.innerHTML = '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>';
            }
        };

        playBtn?.addEventListener('click', async () => {
            if (this.isPaused) {
                this.resume();
                updatePlayIcon(true, false);
                statusEl?.classList.remove('hidden');
            } else if (this.isPlaying) {
                this.pause();
                updatePlayIcon(true, true);
            } else {
                updatePlayIcon(true, false);
                statusEl?.classList.remove('hidden');
                await this.speak(text, {
                    onEnd: () => {
                        updatePlayIcon(false, false);
                        statusEl?.classList.add('hidden');
                    },
                    onError: () => {
                        updatePlayIcon(false, false);
                        statusEl?.classList.add('hidden');
                    }
                });
            }
        });

        stopBtn?.addEventListener('click', () => {
            this.stop();
            updatePlayIcon(false, false);
            statusEl?.classList.add('hidden');
        });

        speedSlider?.addEventListener('input', (e) => {
            const rate = parseFloat(e.target.value);
            this.setRate(rate);
            if (speedValue) speedValue.textContent = `${rate}x`;
        });

        voiceSelect?.addEventListener('change', (e) => {
            this.setVoice(e.target.value);
        });
    }
}

export const tts = new TextToSpeech();

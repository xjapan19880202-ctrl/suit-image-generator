// ===== Suit Image Generator - Main Application =====

(function() {
    'use strict';

    // ===== State =====
    const state = {
        // 生地
        material: 'wool',
        color: 'navy',
        colorHex: '#1a2744',
        colorName: 'ネイビー',
        pattern: 'solid',
        fabricImage: null,

        // スーツ型
        jacket: 'single-2',
        lapel: 'notch',
        vent: 'center',
        pants: 'no-pleat',
        fit: 'regular',

        // シーン
        scene: 'studio',
        modelType: 'japanese-male-30s',
        generateCount: 4,

        // ブランド設定
        brand: {
            name: '',
            logo: null,
            primaryColor: '#1a2744',
            secondaryColor: '#c4a265',
            tone: 'luxury',
            lighting: 'studio-soft',
            background: 'seamless-white',
            watermark: false,
            watermarkPosition: 'bottom-right',
            defaultModel: 'japanese-male-30s',
            defaultCount: 4,
            imageSize: '1024x1536'
        },

        // API
        apiKey: '',
        apiModel: 'dall-e-3',

        // 履歴
        history: [],

        // 生成結果
        results: []
    };

    // ===== 日本語マッピング =====
    const LABELS = {
        material: {
            'wool': 'ウール',
            'cashmere': 'カシミヤ',
            'linen': 'リネン',
            'cotton': 'コットン',
            'silk-blend': 'シルク混',
            'mohair': 'モヘア'
        },
        materialEn: {
            'wool': 'wool',
            'cashmere': 'cashmere',
            'linen': 'linen',
            'cotton': 'cotton',
            'silk-blend': 'silk blend',
            'mohair': 'mohair'
        },
        color: {
            'navy': 'ネイビー',
            'charcoal': 'チャコールグレー',
            'black': 'ブラック',
            'dark-navy': 'ダークネイビー',
            'medium-gray': 'ミディアムグレー',
            'light-gray': 'ライトグレー',
            'brown': 'ブラウン',
            'dark-brown': 'ダークブラウン',
            'tan': 'タン',
            'burgundy': 'バーガンディ',
            'dark-green': 'ダークグリーン',
            'blue-gray': 'ブルーグレー'
        },
        colorEn: {
            'navy': 'navy blue',
            'charcoal': 'charcoal gray',
            'black': 'black',
            'dark-navy': 'dark navy',
            'medium-gray': 'medium gray',
            'light-gray': 'light gray',
            'brown': 'brown',
            'dark-brown': 'dark brown',
            'tan': 'tan',
            'burgundy': 'burgundy',
            'dark-green': 'dark green',
            'blue-gray': 'blue gray'
        },
        pattern: {
            'solid': '無地',
            'pinstripe': 'ピンストライプ',
            'chalk-stripe': 'チョークストライプ',
            'glen-check': 'グレンチェック',
            'houndstooth': '千鳥格子',
            'herringbone': 'ヘリンボーン',
            'windowpane': 'ウィンドウペン',
            'birds-eye': 'バーズアイ'
        },
        patternEn: {
            'solid': 'solid',
            'pinstripe': 'pinstripe',
            'chalk-stripe': 'chalk stripe',
            'glen-check': 'glen check',
            'houndstooth': 'houndstooth',
            'herringbone': 'herringbone',
            'windowpane': 'windowpane check',
            'birds-eye': "bird's eye"
        },
        jacket: {
            'single-2': 'シングル2つボタン',
            'single-3': 'シングル3つボタン',
            'double-4': 'ダブル4つボタン',
            'double-6': 'ダブル6つボタン'
        },
        jacketEn: {
            'single-2': 'single-breasted two-button',
            'single-3': 'single-breasted three-button',
            'double-4': 'double-breasted four-button',
            'double-6': 'double-breasted six-button'
        },
        lapel: {
            'notch': 'ノッチドラペル',
            'peak': 'ピークドラペル',
            'shawl': 'ショールカラー'
        },
        lapelEn: {
            'notch': 'notch lapel',
            'peak': 'peak lapel',
            'shawl': 'shawl collar'
        },
        vent: {
            'center': 'センターベント',
            'side': 'サイドベンツ',
            'none': 'ノーベント'
        },
        ventEn: {
            'center': 'center vent',
            'side': 'side vents',
            'none': 'no vent'
        },
        pants: {
            'no-pleat': 'ノープリーツ',
            'one-pleat': 'ワンプリーツ',
            'two-pleat': 'ツープリーツ'
        },
        fit: {
            'slim': 'スリムフィット',
            'regular': 'レギュラーフィット',
            'comfort': 'コンフォートフィット'
        },
        fitEn: {
            'slim': 'slim fit',
            'regular': 'regular fit',
            'comfort': 'comfort fit / relaxed fit'
        },
        scene: {
            'studio': 'スタジオ撮影',
            'office': 'オフィス',
            'street': 'ストリート',
            'hotel': 'ホテルラウンジ',
            'wedding': 'ウェディング',
            'outdoor': 'アウトドア'
        },
        sceneEn: {
            'studio': 'professional studio with clean background',
            'office': 'modern corporate office',
            'street': 'city street with urban backdrop',
            'hotel': 'luxury hotel lounge',
            'wedding': 'elegant wedding venue',
            'outdoor': 'outdoor garden setting'
        },
        model: {
            'japanese-male-30s': '日本人男性 30代',
            'japanese-male-40s': '日本人男性 40代',
            'japanese-male-50s': '日本人男性 50代',
            'western-male-30s': '外国人男性 30代'
        },
        modelEn: {
            'japanese-male-30s': 'Japanese male model in his 30s, athletic build',
            'japanese-male-40s': 'Japanese male model in his 40s, professional look',
            'japanese-male-50s': 'Japanese male model in his 50s, distinguished look',
            'western-male-30s': 'Western male model in his 30s, athletic build'
        },
        tone: {
            'luxury': 'luxurious, high-end fashion photography',
            'modern': 'modern, clean, minimalist fashion photography',
            'classic': 'classic, timeless, traditional fashion photography',
            'casual': 'casual, approachable, lifestyle fashion photography',
            'editorial': 'editorial, magazine-quality fashion photography'
        },
        lighting: {
            'studio-soft': 'soft studio lighting with subtle shadows',
            'studio-dramatic': 'dramatic studio lighting with strong contrast',
            'natural': 'natural daylight, soft and even',
            'golden-hour': 'warm golden hour lighting'
        },
        background: {
            'seamless-white': 'seamless white backdrop',
            'seamless-gray': 'seamless gray backdrop',
            'gradient': 'subtle gradient background',
            'contextual': '' // uses scene background
        }
    };

    // ===== DOM Elements =====
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    // ===== Initialization =====
    function init() {
        loadSettings();
        bindNavigation();
        bindOptionSelectors();
        bindColorSwatches();
        bindCountSelector();
        bindFileUploads();
        bindGenerateButton();
        bindBrandSettings();
        bindPromptEditor();
        bindAPIModal();
        updatePromptPreview();
    }

    // ===== Navigation =====
    function bindNavigation() {
        $$('.nav-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.dataset.section;
                $$('.nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                $$('.section').forEach(s => s.classList.remove('active'));
                $(`#${section}`).classList.add('active');
            });
        });
    }

    // ===== Option Selectors =====
    function bindOptionSelectors() {
        // Material
        $$('[data-material]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-material]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.material = btn.dataset.material;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Pattern
        $$('[data-pattern]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-pattern]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.pattern = btn.dataset.pattern;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Jacket
        $$('[data-jacket]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-jacket]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.jacket = btn.dataset.jacket;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Lapel
        $$('[data-lapel]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-lapel]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.lapel = btn.dataset.lapel;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Vent
        $$('[data-vent]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-vent]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.vent = btn.dataset.vent;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Pants
        $$('[data-pants]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-pants]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.pants = btn.dataset.pants;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Fit
        $$('[data-fit]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-fit]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.fit = btn.dataset.fit;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Scene
        $$('[data-scene]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-scene]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.scene = btn.dataset.scene;
                updateSummary();
                updatePromptPreview();
            });
        });

        // Model
        $$('[data-model]').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('[data-model]').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                state.modelType = btn.dataset.model;
                updateSummary();
                updatePromptPreview();
            });
        });
    }

    // ===== Color Swatches =====
    function bindColorSwatches() {
        $$('.color-swatch').forEach(swatch => {
            swatch.addEventListener('click', () => {
                $$('.color-swatch').forEach(s => s.classList.remove('selected'));
                swatch.classList.add('selected');
                state.color = swatch.dataset.color;
                state.colorHex = swatch.style.background;
                state.colorName = LABELS.color[swatch.dataset.color];
                $('.selected-color-name').textContent = state.colorName;
                updateSummary();
                updatePromptPreview();
            });
        });
    }

    // ===== Count Selector =====
    function bindCountSelector() {
        $$('.count-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                $$('.count-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.generateCount = parseInt(btn.dataset.count);
            });
        });
    }

    // ===== File Uploads =====
    function bindFileUploads() {
        // Fabric upload
        const fabricUpload = $('#fabric-upload');
        const fabricFile = $('#fabric-file');

        fabricUpload.addEventListener('click', (e) => {
            if (e.target.closest('.upload-remove')) return;
            fabricFile.click();
        });

        fabricUpload.addEventListener('dragover', (e) => {
            e.preventDefault();
            fabricUpload.style.borderColor = 'var(--primary)';
        });

        fabricUpload.addEventListener('dragleave', () => {
            fabricUpload.style.borderColor = '';
        });

        fabricUpload.addEventListener('drop', (e) => {
            e.preventDefault();
            fabricUpload.style.borderColor = '';
            if (e.dataTransfer.files.length) {
                handleFabricFile(e.dataTransfer.files[0]);
            }
        });

        fabricFile.addEventListener('change', () => {
            if (fabricFile.files.length) {
                handleFabricFile(fabricFile.files[0]);
            }
        });

        // Remove fabric image
        fabricUpload.querySelector('.upload-remove')?.addEventListener('click', (e) => {
            e.stopPropagation();
            state.fabricImage = null;
            fabricUpload.querySelector('.upload-placeholder').style.display = '';
            fabricUpload.querySelector('.upload-preview').style.display = 'none';
            fabricFile.value = '';
        });

        // Logo upload
        const logoUpload = $('#logo-upload');
        const logoFile = $('#logo-file');

        if (logoUpload) {
            logoUpload.addEventListener('click', (e) => {
                if (e.target.closest('.upload-remove')) return;
                logoFile.click();
            });

            logoFile.addEventListener('change', () => {
                if (logoFile.files.length) {
                    handleLogoFile(logoFile.files[0]);
                }
            });

            logoUpload.querySelector('.upload-remove')?.addEventListener('click', (e) => {
                e.stopPropagation();
                state.brand.logo = null;
                logoUpload.querySelector('.upload-placeholder').style.display = '';
                logoUpload.querySelector('.upload-preview').style.display = 'none';
                logoFile.value = '';
            });
        }
    }

    function handleFabricFile(file) {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            state.fabricImage = e.target.result;
            const upload = $('#fabric-upload');
            upload.querySelector('.upload-placeholder').style.display = 'none';
            const preview = upload.querySelector('.upload-preview');
            preview.style.display = '';
            preview.querySelector('img').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    function handleLogoFile(file) {
        if (!file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            state.brand.logo = e.target.result;
            const upload = $('#logo-upload');
            upload.querySelector('.upload-placeholder').style.display = 'none';
            const preview = upload.querySelector('.upload-preview');
            preview.style.display = '';
            preview.querySelector('img').src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    // ===== Summary Update =====
    function updateSummary() {
        $('#summary-material').textContent = LABELS.material[state.material];
        $('#summary-color').innerHTML = `<span class="summary-color-dot" style="background:${state.colorHex}"></span> ${state.colorName}`;
        $('#summary-pattern').textContent = LABELS.pattern[state.pattern];
        $('#summary-jacket').textContent = LABELS.jacket[state.jacket];
        $('#summary-lapel').textContent = LABELS.lapel[state.lapel];
        $('#summary-fit').textContent = LABELS.fit[state.fit];
        $('#summary-scene').textContent = LABELS.scene[state.scene];
    }

    // ===== Prompt Generation =====
    function generatePrompt() {
        const material = LABELS.materialEn[state.material];
        const color = LABELS.colorEn[state.color];
        const pattern = LABELS.patternEn[state.pattern];
        const jacket = LABELS.jacketEn[state.jacket];
        const lapel = LABELS.lapelEn[state.lapel];
        const vent = LABELS.ventEn[state.vent];
        const fit = LABELS.fitEn[state.fit];
        const scene = LABELS.sceneEn[state.scene];
        const model = LABELS.modelEn[state.modelType];

        // ブランド設定の反映
        const tone = LABELS.tone[state.brand.tone] || LABELS.tone['luxury'];
        const lighting = LABELS.lighting[state.brand.lighting] || LABELS.lighting['studio-soft'];
        const bg = LABELS.background[state.brand.background] || LABELS.background['seamless-white'];
        const backgroundStr = bg || scene;

        const prompt = `A full-body professional fashion photograph of a ${model} wearing a bespoke ${color} ${pattern} ${material} suit. The suit features a ${jacket} jacket with ${lapel}, ${vent}, and ${fit} silhouette. The trousers have a clean, tailored finish. The model is standing confidently in a ${backgroundStr || scene} setting. ${tone}, ${lighting}. Ultra-high resolution, 8K quality, sharp details showing the texture and drape of the ${material} fabric. The ${color} color is accurately represented with realistic fabric sheen and depth.`;

        return prompt;
    }

    function updatePromptPreview() {
        const prompt = generatePrompt();
        $('#prompt-text').textContent = prompt;
    }

    // ===== Prompt Editor =====
    function bindPromptEditor() {
        const editBtn = $('#edit-prompt-btn');
        const promptText = $('#prompt-text');
        let isEditing = false;

        editBtn.addEventListener('click', () => {
            isEditing = !isEditing;
            promptText.contentEditable = isEditing ? 'true' : 'false';
            editBtn.textContent = isEditing ? '完了' : '編集';
            if (isEditing) {
                promptText.focus();
            }
        });
    }

    // ===== API Modal =====
    function bindAPIModal() {
        const modal = $('#api-modal');
        const cancelBtn = $('#api-modal-cancel');
        const saveBtn = $('#api-modal-save');

        cancelBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        saveBtn.addEventListener('click', () => {
            const key = $('#api-key-input').value.trim();
            const model = $('#api-model-select').value;

            if (!key) {
                showToast('APIキーを入力してください');
                return;
            }

            state.apiKey = key;
            state.apiModel = model;
            saveSettings();
            modal.style.display = 'none';

            // 保存後に生成開始
            startGeneration();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // ===== Generate Button =====
    function bindGenerateButton() {
        $('#generate-btn').addEventListener('click', () => {
            if (!state.apiKey) {
                // APIキー未設定 → モーダル表示
                $('#api-modal').style.display = '';
                return;
            }
            startGeneration();
        });
    }

    // ===== Image Generation =====
    async function startGeneration() {
        const loading = $('#loading');
        const progressBar = $('#loading-progress-bar');
        loading.style.display = '';
        progressBar.style.width = '0%';

        const prompt = $('#prompt-text').textContent;
        const count = state.generateCount;
        const results = [];

        try {
            // プログレスバーアニメーション
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress > 90) progress = 90;
                progressBar.style.width = `${progress}%`;
            }, 500);

            if (state.apiModel === 'gpt-image-1') {
                // GPT Image 1: n パラメータでまとめて生成可能
                const actualCount = Math.min(count, 4);
                const response = await callOpenAIImageAPI(prompt, actualCount);

                if (response && response.data) {
                    response.data.forEach(item => {
                        results.push(item.b64_json ? `data:image/png;base64,${item.b64_json}` : item.url);
                    });
                }

                // 4枚以上のリクエストの場合は追加生成
                if (count > 4) {
                    const remaining = count - 4;
                    const response2 = await callOpenAIImageAPI(prompt, remaining);
                    if (response2 && response2.data) {
                        response2.data.forEach(item => {
                            results.push(item.b64_json ? `data:image/png;base64,${item.b64_json}` : item.url);
                        });
                    }
                }
            } else {
                // DALL-E 3: 1枚ずつ生成
                for (let i = 0; i < count; i++) {
                    const variation = i === 0 ? prompt :
                        prompt + ` Variation ${i + 1}: slightly different pose and angle.`;

                    const response = await callOpenAIImageAPI(variation, 1);

                    if (response && response.data && response.data[0]) {
                        const item = response.data[0];
                        results.push(item.b64_json ? `data:image/png;base64,${item.b64_json}` : item.url);
                    }

                    progress = Math.min(90, (i + 1) / count * 85);
                    progressBar.style.width = `${progress}%`;
                }
            }

            clearInterval(progressInterval);
            progressBar.style.width = '100%';

            state.results = results;

            // 履歴に保存
            addToHistory(results, prompt);

            // 結果表示
            setTimeout(() => {
                loading.style.display = 'none';
                displayResults(results);
                showToast('着画イメージの生成が完了しました', true);
            }, 500);

        } catch (error) {
            loading.style.display = 'none';
            console.error('Generation error:', error);

            if (error.message.includes('401') || error.message.includes('Incorrect API')) {
                showToast('APIキーが無効です。設定を確認してください。');
                state.apiKey = '';
                saveSettings();
            } else if (error.message.includes('429')) {
                showToast('API利用制限に達しました。しばらくお待ちください。');
            } else if (error.message.includes('400')) {
                showToast('プロンプトが不適切な可能性があります。内容を調整してください。');
            } else {
                showToast(`生成エラー: ${error.message}`);
            }
        }
    }

    async function callOpenAIImageAPI(prompt, n = 1) {
        const size = state.brand.imageSize || '1024x1536';

        const body = {
            prompt: prompt,
            n: n,
            size: size
        };

        if (state.apiModel === 'gpt-image-1') {
            body.model = 'gpt-image-1';
            body.output_format = 'b64_json';
        } else {
            body.model = 'dall-e-3';
            body.quality = 'hd';
            body.response_format = 'b64_json';
        }

        const response = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${state.apiKey}`
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error?.message || `API Error: ${response.status}`);
        }

        return await response.json();
    }

    // ===== Display Results =====
    function displayResults(images) {
        const resultArea = $('#result-area');

        if (!images.length) {
            resultArea.innerHTML = `
                <div class="result-placeholder">
                    <div class="placeholder-icon">⚠️</div>
                    <p>画像の生成に失敗しました<br>設定を確認して再度お試しください</p>
                </div>`;
            return;
        }

        let html = '<div class="result-grid">';
        images.forEach((src, i) => {
            html += `
                <div class="result-item" data-index="${i}">
                    <img src="${src}" alt="生成イメージ ${i + 1}" loading="lazy">
                    <div class="result-item-overlay">
                        <button class="result-action-btn download-btn" data-src="${src}" title="ダウンロード">⬇</button>
                        <button class="result-action-btn zoom-btn" data-src="${src}" title="拡大">🔍</button>
                    </div>
                </div>`;
        });
        html += '</div>';

        resultArea.innerHTML = html;

        // Download buttons
        resultArea.querySelectorAll('.download-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                downloadImage(btn.dataset.src);
            });
        });

        // Zoom / Lightbox
        resultArea.querySelectorAll('.zoom-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openLightbox(btn.dataset.src);
            });
        });

        resultArea.querySelectorAll('.result-item').forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img) openLightbox(img.src);
            });
        });
    }

    // ===== Download =====
    function downloadImage(src) {
        const link = document.createElement('a');
        link.href = src;
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
        link.download = `suit-image-${timestamp}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // ===== Lightbox =====
    function openLightbox(src) {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `<img src="${src}" alt="拡大表示">`;
        lightbox.addEventListener('click', () => {
            document.body.removeChild(lightbox);
        });
        document.body.appendChild(lightbox);
    }

    // ===== History =====
    function addToHistory(images, prompt) {
        const entry = {
            id: Date.now(),
            date: new Date().toLocaleString('ja-JP'),
            images: images.slice(0, 4), // 最大4枚保存
            prompt: prompt,
            config: {
                material: LABELS.material[state.material],
                color: state.colorName,
                pattern: LABELS.pattern[state.pattern],
                jacket: LABELS.jacket[state.jacket],
                lapel: LABELS.lapel[state.lapel],
                fit: LABELS.fit[state.fit],
                scene: LABELS.scene[state.scene]
            }
        };

        state.history.unshift(entry);
        if (state.history.length > 20) state.history.pop();

        saveSettings();
        renderHistory();
    }

    function renderHistory() {
        const grid = $('#history-grid');

        if (!state.history.length) {
            grid.innerHTML = '<div class="history-empty"><p>まだ生成履歴はありません</p></div>';
            return;
        }

        let html = '';
        state.history.forEach(entry => {
            const firstImage = entry.images[0];
            const config = entry.config;
            html += `
                <div class="history-card" data-id="${entry.id}">
                    <div class="history-card-image">
                        ${firstImage ?
                            `<img src="${firstImage}" alt="履歴" loading="lazy">` :
                            '<div class="demo-image">👔</div>'
                        }
                    </div>
                    <div class="history-card-info">
                        <div class="history-card-title">${config.color} ${config.pattern} ${config.material}</div>
                        <div class="history-card-meta">${config.jacket} / ${config.lapel}</div>
                        <div class="history-card-meta">${entry.date}</div>
                    </div>
                </div>`;
        });

        grid.innerHTML = html;

        // Click to restore
        grid.querySelectorAll('.history-card').forEach(card => {
            card.addEventListener('click', () => {
                const entry = state.history.find(h => h.id === parseInt(card.dataset.id));
                if (entry && entry.images.length) {
                    // Switch to generator view and display results
                    $$('.nav-btn').forEach(b => b.classList.remove('active'));
                    $$('.nav-btn')[0].classList.add('active');
                    $$('.section').forEach(s => s.classList.remove('active'));
                    $('#generator').classList.add('active');
                    displayResults(entry.images);
                }
            });
        });
    }

    // ===== Brand Settings =====
    function bindBrandSettings() {
        $('#save-brand').addEventListener('click', () => {
            state.brand.name = $('#brand-name').value;
            state.brand.primaryColor = $('#brand-color-primary').value;
            state.brand.secondaryColor = $('#brand-color-secondary').value;
            state.brand.tone = $('#brand-tone').value;
            state.brand.lighting = $('#brand-lighting').value;
            state.brand.background = $('#brand-background').value;
            state.brand.watermark = $('#watermark-enabled').checked;
            state.brand.watermarkPosition = $('#watermark-position').value;
            state.brand.defaultModel = $('#default-model').value;
            state.brand.defaultCount = parseInt($('#default-count').value);
            state.brand.imageSize = $('#image-size').value;

            saveSettings();
            updatePromptPreview();
            showToast('ブランド設定を保存しました', true);
        });
    }

    function loadBrandUI() {
        if (state.brand.name) $('#brand-name').value = state.brand.name;
        $('#brand-color-primary').value = state.brand.primaryColor || '#1a2744';
        $('#brand-color-secondary').value = state.brand.secondaryColor || '#c4a265';
        $('#brand-tone').value = state.brand.tone || 'luxury';
        $('#brand-lighting').value = state.brand.lighting || 'studio-soft';
        $('#brand-background').value = state.brand.background || 'seamless-white';
        $('#watermark-enabled').checked = state.brand.watermark || false;
        $('#watermark-position').value = state.brand.watermarkPosition || 'bottom-right';
        $('#default-model').value = state.brand.defaultModel || 'japanese-male-30s';
        $('#default-count').value = state.brand.defaultCount || 4;
        $('#image-size').value = state.brand.imageSize || '1024x1536';
    }

    // ===== Persistence =====
    function saveSettings() {
        try {
            const data = {
                apiKey: state.apiKey,
                apiModel: state.apiModel,
                brand: state.brand,
                history: state.history
            };
            localStorage.setItem('suit-generator-settings', JSON.stringify(data));
        } catch (e) {
            console.warn('Settings save failed:', e);
        }
    }

    function loadSettings() {
        try {
            const saved = localStorage.getItem('suit-generator-settings');
            if (saved) {
                const data = JSON.parse(saved);
                if (data.apiKey) state.apiKey = data.apiKey;
                if (data.apiModel) state.apiModel = data.apiModel;
                if (data.brand) Object.assign(state.brand, data.brand);
                if (data.history) state.history = data.history;

                if (state.apiKey) {
                    $('#api-key-input').value = state.apiKey;
                }
                if (state.apiModel) {
                    $('#api-model-select').value = state.apiModel;
                }
                loadBrandUI();
                renderHistory();
            }
        } catch (e) {
            console.warn('Settings load failed:', e);
        }
    }

    // ===== Toast =====
    function showToast(message, success = false) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${success ? 'success' : ''}`;
        toast.innerHTML = `${success ? '✓' : '⚠'} ${message}`;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ===== Start =====
    document.addEventListener('DOMContentLoaded', init);
})();

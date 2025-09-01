// Loading inicial e funcionalidades
document.addEventListener('DOMContentLoaded', function() {
    // Elementos de loading
    const initialLoading = document.getElementById('initialLoading');
    const loadingProgress = document.getElementById('loadingProgress');
    const loadingText = document.getElementById('loadingText');
    const downloadLoading = document.getElementById('downloadLoading');
    const downloadProgress = document.getElementById('downloadProgress');
    const downloadBtn = document.getElementById('downloadBtn');
    
    // Simular loading inicial
    function startInitialLoading() {
        const loadingSteps = [
            { progress: 20, text: 'Inicializando...' },
            { progress: 40, text: 'Carregando recursos...' },
            { progress: 60, text: 'Preparando interface...' },
            { progress: 80, text: 'Finalizando...' },
            { progress: 100, text: 'Pronto!' }
        ];
        
        let currentStep = 0;
        
        const updateLoading = () => {
            if (currentStep < loadingSteps.length) {
                const step = loadingSteps[currentStep];
                loadingProgress.style.width = step.progress + '%';
                loadingText.textContent = step.text;
                currentStep++;
                
                setTimeout(updateLoading, 800);
            } else {
                // Finalizar loading
                setTimeout(() => {
                    initialLoading.classList.add('fade-out');
                    setTimeout(() => {
                        initialLoading.style.display = 'none';
                        // Iniciar animações do site
                        startSiteAnimations();
                    }, 800);
                }, 500);
            }
        };
        
        updateLoading();
    }
    
    // Função para animar elementos do site após loading
    function startSiteAnimations() {
        const header = document.querySelector('.header');
        const heroElements = document.querySelectorAll('.hero-text > *');
        
        // Animar header
        header.style.opacity = '0';
        header.style.transform = 'translateY(-20px)';
        header.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
        
        // Animar elementos da hero section
        heroElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `all 0.6s ease ${index * 0.2}s`;
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 300 + (index * 200));
        });
    }
    
    // Função para loading de download
    function startDownloadLoading() {
        downloadLoading.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        const downloadSteps = [
            { progress: 25, text: 'Verificando arquivo...' },
            { progress: 50, text: 'Preparando download...' },
            { progress: 75, text: 'Conectando ao servidor...' },
            { progress: 100, text: 'Iniciando download...' }
        ];
        
        let currentStep = 0;
        
        const updateDownloadProgress = () => {
            if (currentStep < downloadSteps.length) {
                const step = downloadSteps[currentStep];
                downloadProgress.style.width = step.progress + '%';
                currentStep++;
                
                setTimeout(updateDownloadProgress, 600);
            } else {
                // Finalizar loading e abrir download
                setTimeout(() => {
                    downloadLoading.classList.remove('active');
                    document.body.style.overflow = 'auto';
                    
                    // Abrir download em nova aba
                    const downloadUrl = downloadBtn.getAttribute('data-url');
                    window.open(downloadUrl, '_blank');
                    
                    // Resetar progresso
                    setTimeout(() => {
                        downloadProgress.style.width = '0%';
                    }, 300);
                }, 500);
            }
        };
        
        updateDownloadProgress();
    }
    
    // Event listener para botão de download
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            startDownloadLoading();
        });
    }
    
    // Iniciar loading inicial
    startInitialLoading();
    
    // Navegação e efeitos
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.section');
    
    // Função para mostrar uma seção específica
    function showSection(sectionId) {
        console.log('Mostrando seção:', sectionId); // Debug
        
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            console.log('Seção ativada:', sectionId); // Debug
        }
    }
    
    // Mostrar a seção Home por padrão
    showSection('home');
    
    // Logo - Ir para o início
    const logoBtn = document.getElementById('logoBtn');
    if (logoBtn) {
        logoBtn.addEventListener('click', function() {
            // Remover classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe active ao link Home
            const homeLink = document.querySelector('a[href="#home"]');
            if (homeLink) {
                homeLink.classList.add('active');
            }
            
            // Mostrar a seção Home
            showSection('home');
        });
    }
    
    // Adicionar event listeners para os links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe active ao link clicado
            this.classList.add('active');
            
            // Mostrar a seção correspondente
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
        });
    });
    
    // Adicionar efeitos de hover nos cards
    const cards = document.querySelectorAll('.download-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Adicionar efeito de clique no botão Discord
    const discordBtn = document.querySelector('.discord-btn');
    if (discordBtn) {
        discordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            discordModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Previne scroll
            
            // Adicionar animação de entrada
            setTimeout(() => {
                discordModal.style.animation = 'modalPulse 0.3s ease-out';
            }, 100);
        });
    }
    
    // Modal de Demonstração
    const demoBtn = document.getElementById('demoBtn');
    const demoModal = document.getElementById('demoModal');
    const closeModal = document.getElementById('closeModal');
    const demoVideo = document.getElementById('demoVideo');
    const videoOverlay = document.getElementById('videoOverlay');
    const playButton = document.getElementById('playButton');
    const qualitySelect = document.getElementById('qualitySelect');
    const videoDuration = document.getElementById('videoDuration');
    const videoResolution = document.getElementById('videoResolution');
    
    // Abrir modal
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            demoModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Previne scroll
        });
    }
    
    // Fechar modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            demoModal.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restaura scroll
            // Pausar vídeo quando fechar
            if (demoVideo) {
                demoVideo.pause();
                // Mostrar overlay novamente
                if (videoOverlay) {
                    videoOverlay.classList.remove('hidden');
                }
            }
        });
    }
    
    // Fechar modal clicando fora dele
    if (demoModal) {
        demoModal.addEventListener('click', function(e) {
            if (e.target === demoModal) {
                demoModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                // Pausar vídeo quando fechar
                if (demoVideo) {
                    demoVideo.pause();
                    // Mostrar overlay novamente
                    if (videoOverlay) {
                        videoOverlay.classList.remove('hidden');
                    }
                }
            }
        });
    }
    
    // Fechar modal com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && demoModal.classList.contains('active')) {
            demoModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            // Pausar vídeo quando fechar
            if (demoVideo) {
                demoVideo.pause();
                // Mostrar overlay novamente
                if (videoOverlay) {
                    videoOverlay.classList.remove('hidden');
                }
            }
        }
    });
    
    // Controles do vídeo
    if (demoVideo) {
        // Quando o vídeo carrega
        demoVideo.addEventListener('loadedmetadata', function() {
            updateVideoStats();
        });
        
        // Quando o vídeo começa a tocar
        demoVideo.addEventListener('play', function() {
            if (videoOverlay) {
                videoOverlay.classList.add('hidden');
            }
        });
        
        // Quando o vídeo pausa
        demoVideo.addEventListener('pause', function() {
            if (videoOverlay) {
                videoOverlay.classList.remove('hidden');
            }
        });
        
        // Quando o vídeo termina
        demoVideo.addEventListener('ended', function() {
            if (videoOverlay) {
                videoOverlay.classList.remove('hidden');
            }
        });
        
        // Atualizar estatísticas do vídeo
        function updateVideoStats() {
            // Duração
            const duration = Math.floor(demoVideo.duration);
            const minutes = Math.floor(duration / 60);
            const seconds = duration % 60;
            videoDuration.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Resolução
            videoResolution.textContent = `${demoVideo.videoWidth}x${demoVideo.videoHeight}`;
        }
    }
    
    // Botão de play do overlay
    if (playButton) {
        playButton.addEventListener('click', function() {
            if (demoVideo) {
                demoVideo.play();
            }
        });
    }
    
    // Controle de qualidade
    if (qualitySelect) {
        qualitySelect.addEventListener('change', function() {
            const selectedQuality = this.value;
            const currentTime = demoVideo.currentTime;
            const wasPlaying = !demoVideo.paused;
            
            // Simular mudança de qualidade com diferentes resoluções
            const qualitySettings = {
                'auto': { width: 1920, height: 1080, bitrate: 'auto' },
                '4k': { width: 3840, height: 2160, bitrate: 'high' },
                '2k': { width: 2560, height: 1440, bitrate: 'high' },
                '1080p': { width: 1920, height: 1080, bitrate: 'high' },
                '720p': { width: 1280, height: 720, bitrate: 'medium' },
                '480p': { width: 854, height: 480, bitrate: 'low' },
                '360p': { width: 640, height: 360, bitrate: 'low' }
            };
            
            const settings = qualitySettings[selectedQuality];
            
            // Mostrar indicador de mudança de qualidade
            showQualityChangeIndicator(selectedQuality);
            
            // Simular tempo de carregamento baseado na qualidade
            const loadTime = selectedQuality === 'auto' ? 500 : 
                           selectedQuality === '4k' ? 2000 :
                           selectedQuality === '2k' ? 1500 :
                           selectedQuality === '1080p' ? 1000 :
                           selectedQuality === '720p' ? 800 :
                           selectedQuality === '480p' ? 600 : 500;
            
            setTimeout(() => {
                // Atualizar estatísticas baseado na qualidade selecionada
                updateQualityStats(selectedQuality, settings);
                
                // Restaurar posição e estado de reprodução
                demoVideo.currentTime = currentTime;
                if (wasPlaying) {
                    demoVideo.play();
                }
                
                // Esconder indicador
                hideQualityChangeIndicator();
            }, loadTime);
        });
    }
    
    // Função para mostrar indicador de mudança de qualidade
    function showQualityChangeIndicator(quality) {
        const indicator = document.createElement('div');
        indicator.id = 'qualityIndicator';
        indicator.innerHTML = `
            <div class="quality-indicator">
                <i class="fas fa-cog fa-spin"></i>
                <span>Mudando para ${quality.toUpperCase()}...</span>
            </div>
        `;
        indicator.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: #00FFFF;
            padding: 1rem 2rem;
            border-radius: 10px;
            border: 1px solid #00FFFF;
            z-index: 4000;
            display: flex;
            align-items: center;
            gap: 1rem;
            font-weight: bold;
            backdrop-filter: blur(10px);
        `;
        document.body.appendChild(indicator);
    }
    
    // Função para esconder indicador de mudança de qualidade
    function hideQualityChangeIndicator() {
        const indicator = document.getElementById('qualityIndicator');
        if (indicator) {
            indicator.style.opacity = '0';
            indicator.style.transform = 'translate(-50%, -50%) scale(0.8)';
            setTimeout(() => {
                indicator.remove();
            }, 300);
        }
    }
    
    // Função para atualizar estatísticas baseado na qualidade
    function updateQualityStats(quality, settings) {
        const qualityResolutions = {
            'auto': '1920x1080',
            '4k': '3840x2160',
            '2k': '2560x1440',
            '1080p': '1920x1080',
            '720p': '1280x720',
            '480p': '854x480',
            '360p': '640x360'
        };
        
        if (videoResolution) {
            videoResolution.textContent = qualityResolutions[quality] || '1920x1080';
        }
        
        // Atualizar o vídeo com a nova qualidade (simulado)
        console.log(`Qualidade alterada para: ${quality} (${settings.width}x${settings.height})`);
        
        // Em um caso real, você carregaria um vídeo diferente ou ajustaria a qualidade
        // Aqui estamos apenas simulando a mudança
        if (demoVideo) {
            // Adicionar uma classe para indicar a qualidade atual
            demoVideo.className = `quality-${quality}`;
            
            // Simular ajuste de qualidade
            demoVideo.style.filter = quality === '4k' ? 'contrast(1.1) saturate(1.1)' :
                                   quality === '2k' ? 'contrast(1.05) saturate(1.05)' :
                                   quality === '1080p' ? 'contrast(1)' :
                                   quality === '720p' ? 'contrast(0.98)' :
                                   quality === '480p' ? 'contrast(0.95) saturate(0.95)' :
                                   quality === '360p' ? 'contrast(0.9) saturate(0.9)' : 'contrast(1)';
        }
    }
    
    // Modal de Thumbnail Ampliada
    const thumbnailBtn = document.getElementById('thumbnailBtn');
    const thumbnailModal = document.getElementById('thumbnailModal');
    const thumbnailCloseBtn = document.getElementById('thumbnailCloseBtn');
    
    // Abrir modal de thumbnail
    if (thumbnailBtn) {
        thumbnailBtn.addEventListener('click', function() {
            thumbnailModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Previne scroll
            
            // Adicionar efeito de entrada
            setTimeout(() => {
                thumbnailModal.style.animation = 'modalPulse 0.3s ease-out';
            }, 100);
        });
    }
    
    // Função para fechar modal com animação
    function closeThumbnailModal() {
        // Animar saída
        const modalContent = thumbnailModal.querySelector('.thumbnail-modal-content');
        const closeBtn = thumbnailModal.querySelector('.thumbnail-close-btn');
        
        // Animar botão X primeiro
        closeBtn.style.transform = 'scale(0.8) rotate(-90deg)';
        closeBtn.style.opacity = '0';
        
        // Animar conteúdo
        setTimeout(() => {
            modalContent.style.transform = 'scale(0.3) rotate(-10deg)';
            modalContent.style.filter = 'blur(5px)';
        }, 100);
        
        // Fechar modal após animação
        setTimeout(() => {
            thumbnailModal.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Resetar estilos após fechar
            setTimeout(() => {
                modalContent.style.transform = '';
                modalContent.style.filter = '';
                closeBtn.style.transform = '';
                closeBtn.style.opacity = '';
                thumbnailModal.style.animation = '';
            }, 300);
        }, 300);
    }
    
    // Fechar modal de thumbnail
    if (thumbnailCloseBtn) {
        thumbnailCloseBtn.addEventListener('click', closeThumbnailModal);
    }
    
    // Fechar modal de thumbnail clicando fora dele
    if (thumbnailModal) {
        thumbnailModal.addEventListener('click', function(e) {
            if (e.target === thumbnailModal) {
                closeThumbnailModal();
            }
        });
    }
    
    // Fechar modal de thumbnail com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && thumbnailModal.classList.contains('active')) {
            closeThumbnailModal();
        }
    });
    
    // Botão "Baixar Agora" - Navegar para Downloads
    const downloadNowBtn = document.getElementById('downloadNowBtn');
    if (downloadNowBtn) {
        downloadNowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe active ao link Downloads
            const downloadsLink = document.querySelector('a[href="#downloads"]');
            if (downloadsLink) {
                downloadsLink.classList.add('active');
            }
            
            // Mostrar a seção Downloads
            showSection('downloads');
        });
    }
    
    // Adicionar efeitos de partículas no fundo
    createParticles();
    
    // Adicionar animação de entrada para elementos
    animateOnScroll();

    // Modal de Discord
    const discordModal = document.getElementById('discordModal');
    const discordCloseBtn = document.getElementById('discordCloseBtn');

    
    // Abrir modal do Discord
    if (discordBtn) {
        discordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            discordModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Previne scroll
        });
    }
    
    // Fechar modal do Discord
    if (discordCloseBtn) {
        discordCloseBtn.addEventListener('click', function() {
            discordModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Fechar modal do Discord clicando fora dele
    if (discordModal) {
        discordModal.addEventListener('click', function(e) {
            if (e.target === discordModal) {
                discordModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Fechar modal do Discord com tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && discordModal.classList.contains('active')) {
            discordModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    

    

    

});

// Função para criar partículas no fundo
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Criar algumas partículas
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(0, 255, 255, 0.3);
            border-radius: 50%;
            animation: float ${Math.random() * 10 + 10}s linear infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particleContainer.appendChild(particle);
    }
    
    // Adicionar keyframes para animação das partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% {
                transform: translateY(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Função para animar elementos no scroll
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animar elementos da seção home
    const heroElements = document.querySelectorAll('.hero-text > *');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(element);
    });
    
    // Animar cards de download
    const cards = document.querySelectorAll('.download-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

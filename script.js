// Generate floating particles
function generateParticles() {
    const container = document.createElement('div');
    container.className = 'floating-particles';
    document.body.appendChild(container);

    const particlesCount = 20;
    const colors = ['#6C63FF', '#00D4AA', '#8B5CF6', '#F59E0B'];

    for (let i = 0; i < particlesCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 20 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 10 + 10;
        
        // Apply styles
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.opacity = Math.random() * 0.2 + 0.05;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.position = 'absolute';
        particle.style.borderRadius = '50%';
        particle.style.animation = 'float 20s infinite linear';
        
        container.appendChild(particle);
    }
}

// Add CSS for particle animation
const particleStyles = `
@keyframes float {
    0%, 100% {
        transform: translate(0, 0) rotate(0deg);
    }
    25% {
        transform: translate(100px, 100px) rotate(90deg);
    }
    50% {
        transform: translate(0, 200px) rotate(180deg);
    }
    75% {
        transform: translate(-100px, 100px) rotate(270deg);
    }
}

.floating-particles {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
}

.particle {
    position: absolute;
    border-radius: 50%;
    animation: float 20s infinite linear;
}
`;

// Add particle styles to document
const particleStyleSheet = document.createElement('style');
particleStyleSheet.textContent = particleStyles;
document.head.appendChild(particleStyleSheet);

class ImageManager {
    constructor() {
        this.images = new Map();
        this.preloadedImages = new Set();
    }

    preloadImages() {
        const imageUrls = [
            'assets/images/logos/logo.svg',
            'assets/images/backgrounds/hero-bg.jpg',
            'assets/images/icons/wallet.svg',
            'assets/images/icons/staking.svg',
            'assets/images/icons/governance.svg',
            'assets/images/icons/rewards.svg',
            // Add all your image paths here
        ];

        imageUrls.forEach(url => {
            const img = new Image();
            img.src = url;
            img.onload = () => {
                this.preloadedImages.add(url);
                this.updateImageStatus(img);
            };
            img.onerror = () => {
                console.warn(`Failed to load image: ${url}`);
                this.loadFallbackImage(img);
            };
            this.images.set(url, img);
        });
    }

    updateImageStatus(imgElement) {
        if (imgElement.classList) {
            imgElement.classList.add('loaded');
        }
    }

    loadFallbackImage(imgElement) {
        // Set a fallback gradient background
        imgElement.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        imgElement.style.borderRadius = '8px';
    }

    lazyLoadImages() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    if (img.classList) {
                        img.classList.add('loaded');
                    }
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    optimizeImageLoading() {
        // Implement progressive image loading
        const highPriorityImages = document.querySelectorAll('.hero-bg, .logo-img, .nav-icon');
        const lowPriorityImages = document.querySelectorAll('.feature-card img, .footer img');

        // Load high priority images first
        setTimeout(() => {
            this.loadLowPriorityImages();
        }, 1000);
    }

    loadLowPriorityImages() {
        const lowPriority = document.querySelectorAll('img[loading="lazy"]');
        lowPriority.forEach(img => {
            if (!img.src) {
                img.src = img.dataset.src || img.src;
            }
        });
    }
}

class ImageLoader {
    constructor() {
        this.totalImages = 0;
        this.loadedImages = 0;
        this.loadingBar = document.createElement('div');
        this.loadingBar.className = 'image-loading-bar';
        this.loadingBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(90deg, #667eea, #764ba2);
            z-index: 9999;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(this.loadingBar);
    }

    trackImage(img) {
        this.totalImages++;
        img.onload = () => {
            this.loadedImages++;
            this.updateProgress();
        };
    }

    updateProgress() {
        const progress = (this.loadedImages / this.totalImages) * 100;
        this.loadingBar.style.width = `${progress}%`;
        
        if (progress === 100) {
            setTimeout(() => {
                this.loadingBar.style.opacity = '0';
                setTimeout(() => this.loadingBar.remove(), 300);
            }, 500);
        }
    }
}

// CSS for loading animation
const loadingStyles = `
@keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

.image-placeholder {
    border-radius: 8px;
    overflow: hidden;
}
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = loadingStyles;
document.head.appendChild(styleSheet);

// Utility function for image placeholders
function createImagePlaceholder(width, height) {
    const placeholder = document.createElement('div');
    placeholder.className = 'image-placeholder';
    placeholder.style.width = `${width}px`;
    placeholder.style.height = `${height}px`;
    placeholder.style.background = 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)';
    placeholder.style.backgroundSize = '200% 100%';
    placeholder.style.animation = 'loading 1.5s infinite';
    return placeholder;
}

class VaultXPlatform {
    constructor() {
        this.provider = null;
        this.signer = null;
        this.contracts = {};
        this.userAddress = null;
        this.currentNetwork = null;
        this.isConnected = false;
        this.imageManager = new ImageManager(); // Correct placement
        
        this.initialize();
    }

    async initialize() {
        // Preload images
        this.imageManager.preloadImages();
        this.imageManager.lazyLoadImages();
        this.imageManager.optimizeImageLoading();
        
        // Check if wallet is already connected
        if (window.ethereum && window.ethereum.selectedAddress) {
            await this.connectWallet();
        }
        
        this.setupEventListeners();
        this.loadPlatformData();
        this.startAutoRefresh();
    }

    setupEventListeners() {
        // Wallet connection
        const connectBtn = document.getElementById('connectWalletBtn');
        if (connectBtn) {
            connectBtn.addEventListener('click', () => {
                this.connectWallet();
            });
        }

        // Network change
        if (window.ethereum) {
            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });

            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    this.handleDisconnect();
                } else {
                    this.userAddress = accounts[0];
                    this.updateWalletDisplay();
                    this.loadUserData();
                }
            });
        }

        // Proposal filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const filter = e.target.dataset.filter;
                this.filterProposals(filter);
                
                // Update active filter
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });
    }

    async connectWallet() {
        try {
            this.showLoading();
            
            if (!window.ethereum) {
                throw new Error('Please install MetaMask!');
            }

            // Request account access
            const accounts = await window.ethereum.request({ 
                method: 'eth_requestAccounts' 
            });
            
            this.userAddress = accounts[0];
            this.provider = new ethers.providers.Web3Provider(window.ethereum);
            this.signer = this.provider.getSigner();
            
            // Check network
            const network = await this.provider.getNetwork();
            this.currentNetwork = network.chainId;
            
            if (CONFIG && CONFIG.SETTINGS && this.currentNetwork !== CONFIG.SETTINGS.DEFAULT_NETWORK) {
                await this.switchNetwork();
            }
            
            // Initialize contracts
            await this.initializeContracts();
            
            this.isConnected = true;
            this.updateWalletDisplay();
            await this.loadUserData();
            await this.loadPlatformData();
            
            this.showNotification('Wallet connected successfully!', 'success');
            
        } catch (error) {
            console.error('Wallet connection failed:', error);
            this.showNotification(`Connection failed: ${error.message}`, 'error');
        } finally {
            this.hideLoading();
        }
    }

    async switchNetwork() {
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: `0x${CONFIG.SETTINGS.DEFAULT_NETWORK.toString(16)}` }],
            });
        } catch (switchError) {
            // If network doesn't exist in wallet, add it
            if (switchError.code === 4902) {
                try {
                    const networkConfig = CONFIG.NETWORK.TESTNET;
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: `0x${networkConfig.chainId.toString(16)}`,
                            chainName: networkConfig.name,
                            rpcUrls: [networkConfig.rpcUrl],
                            nativeCurrency: {
                                name: 'ETH',
                                symbol: 'ETH',
                                decimals: 18
                            },
                            blockExplorerUrls: [networkConfig.explorer]
                        }]
                    });
                } catch (addError) {
                    throw new Error('Failed to add network to wallet');
                }
            }
        }
    }

    async initializeContracts() {
        try {
            // Check if CONFIG and ABI are defined
            if (!CONFIG || !ABI) {
                console.warn('CONFIG or ABI not defined. Skipping contract initialization.');
                return;
            }
            
            // Initialize VLX Token Contract
            if (CONFIG.CONTRACTS.VLX_TOKEN && ABI.VLX_TOKEN) {
                this.contracts.VLX = new ethers.Contract(
                    CONFIG.CONTRACTS.VLX_TOKEN,
                    ABI.VLX_TOKEN,
                    this.signer
                );
            }

            // Initialize Staking Contract
            if (CONFIG.CONTRACTS.STAKING_POOL && ABI.STAKING_POOL) {
                this.contracts.STAKING = new ethers.Contract(
                    CONFIG.CONTRACTS.STAKING_POOL,
                    ABI.STAKING_POOL,
                    this.signer
                );
            }

            // Initialize Governance Contract
            if (CONFIG.CONTRACTS.GOVERNANCE && ABI.GOVERNANCE) {
                this.contracts.GOVERNANCE = new ethers.Contract(
                    CONFIG.CONTRACTS.GOVERNANCE,
                    ABI.GOVERNANCE,
                    this.signer
                );
            }

            console.log('Contracts initialized successfully');
        } catch (error) {
            console.error('Failed to initialize contracts:', error);
        }
    }

    async loadUserData() {
        if (!this.isConnected) return;

        try {
            // Load wallet balance
            if (this.contracts.VLX) {
                const balance = await this.contracts.VLX.balanceOf(this.userAddress);
                const formattedBalance = ethers.utils.formatEther(balance);
                const walletBalanceEl = document.getElementById('walletBalance');
                if (walletBalanceEl) {
                    walletBalanceEl.textContent = formattedBalance;
                }
            }

            // Load staked amount
            if (this.contracts.STAKING) {
                const staked = await this.contracts.STAKING.getUserStake(this.userAddress);
                const formattedStaked = ethers.utils.formatEther(staked);
                const stakedAmountEl = document.getElementById('stakedAmount');
                if (stakedAmountEl) {
                    stakedAmountEl.textContent = formattedStaked;
                }
            }

            // Load pending rewards
            if (this.contracts.STAKING) {
                const rewards = await this.contracts.STAKING.getPendingRewards(this.userAddress);
                const formattedRewards = ethers.utils.formatEther(rewards);
                const pendingRewardsEl = document.getElementById('pendingRewards');
                if (pendingRewardsEl) {
                    pendingRewardsEl.textContent = formattedRewards;
                }
            }

            // Calculate estimated rewards (APY calculation)
            const estimatedRewardsEl = document.getElementById('estimatedRewards');
            if (estimatedRewardsEl) {
                const stakedAmountEl = document.getElementById('stakedAmount');
                if (stakedAmountEl) {
                    const stakedValue = parseFloat(stakedAmountEl.textContent) || 0;
                    const apy = 15.5; // This should come from contract or config
                    const estimated = (stakedValue * apy) / 100;
                    estimatedRewardsEl.textContent = estimated.toFixed(2);
                }
            }

        } catch (error) {
            console.error('Failed to load user data:', error);
        }
    }

    async loadPlatformData() {
        try {
            // Load platform stats if connected
            if (this.isConnected && this.contracts.STAKING) {
                const totalStaked = await this.contracts.STAKING.totalStaked();
                const stakersCount = await this.contracts.STAKING.getStakersCount();
                
                const totalValueLockedEl = document.getElementById('totalValueLocked');
                if (totalValueLockedEl) {
                    totalValueLockedEl.textContent = ethers.utils.formatEther(totalStaked) + ' VLX';
                }
                
                const activeStakersEl = document.getElementById('activeStakers');
                if (activeStakersEl) {
                    activeStakersEl.textContent = stakersCount.toString();
                }
            }

            // Load proposals
            await this.loadProposals();
            
        } catch (error) {
            console.error('Failed to load platform data:', error);
        }
    }

    async loadProposals() {
        try {
            if (!this.isConnected || !this.contracts.GOVERNANCE) return;

            const proposals = await this.contracts.GOVERNANCE.getProposals();
            const proposalsList = document.getElementById('proposalsList');
            if (!proposalsList) return;
            
            proposalsList.innerHTML = '';

            proposals.forEach((proposal, index) => {
                const proposalCard = this.createProposalCard(proposal, index);
                proposalsList.appendChild(proposalCard);
            });

            const activeProposalsEl = document.getElementById('activeProposals');
            if (activeProposalsEl) {
                activeProposalsEl.textContent = 
                    proposals.filter(p => !p.executed && p.endTime > Date.now()/1000).length;
            }

        } catch (error) {
            console.error('Failed to load proposals:', error);
        }
    }

    createProposalCard(proposal, id) {
        const card = document.createElement('div');
        card.className = 'proposal-card fade-in';
        
        const isActive = !proposal.executed && proposal.endTime > Date.now()/1000;
        const status = isActive ? 'Active' : proposal.executed ? 'Passed' : 'Failed';
        const statusClass = `status-${status.toLowerCase()}`;
        
        const totalVotes = proposal.votesFor + proposal.votesAgainst;
        const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes * 100).toFixed(1) : 0;
        
        card.innerHTML = `
            <div class="proposal-header">
                <h3>${proposal.title}</h3>
                <span class="proposal-status ${statusClass}">${status}</span>
            </div>
            <p>${proposal.description}</p>
            <div class="proposal-meta">
                <p>ID: #${id}</p>
                <p>Ends: ${new Date(proposal.endTime * 1000).toLocaleDateString()}</p>
            </div>
            <div class="vote-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${forPercentage}%"></div>
                </div>
                <div class="vote-stats">
                    <span>For: ${ethers.utils.formatEther(proposal.votesFor)} VLX (${forPercentage}%)</span>
                    <span>Against: ${ethers.utils.formatEther(proposal.votesAgainst)} VLX</span>
                </div>
            </div>
            ${isActive ? `
                <div class="vote-buttons">
                    <button class="btn-vote btn-vote-yes" onclick="window.vaultx.vote(${id}, true)">
                        Vote Yes
                    </button>
                    <button class="btn-vote btn-vote-no" onclick="window.vaultx.vote(${id}, false)">
                        Vote No
                    </button>
                </div>
            ` : ''}
        `;
        
        return card;
    }

    async stakeTokens() {
        if (!this.isConnected) {
            this.showNotification('Please connect wallet first', 'warning');
            return;
        }

        const amountInput = document.getElementById('stakeAmount');
        if (!amountInput) return;
        
        const amount = amountInput.value;
        
        if (!amount || parseFloat(amount) <= 0) {
            this.showNotification('Please enter a valid amount', 'warning');
            return;
        }

        try {
            this.showTransactionModal('Staking VLX Tokens');
            
            const amountWei = ethers.utils.parseEther(amount);
            
            // Check allowance first
            const allowance = await this.contracts.VLX.allowance(
                this.userAddress,
                CONFIG.CONTRACTS.STAKING_POOL
            );
            
            if (allowance.lt(amountWei)) {
                // Need to approve first
                await this.showTransactionStep('Approving token transfer...');
                const approveTx = await this.contracts.VLX.approve(
                    CONFIG.CONTRACTS.STAKING_POOL,
                    amountWei
                );
                await this.waitForTransaction(approveTx);
            }
            
            // Execute stake
            await this.showTransactionStep('Staking tokens...');
            const stakeTx = await this.contracts.STAKING.stake(amountWei);
            const receipt = await this.waitForTransaction(stakeTx);
            
            this.showNotification('Tokens staked successfully!', 'success');
            await this.loadUserData();
            await this.loadPlatformData();
            
        } catch (error) {
            console.error('Staking failed:', error);
            this.showNotification(`Staking failed: ${error.message}`, 'error');
        } finally {
            this.closeModal();
            amountInput.value = '';
        }
    }

    async unstakeTokens() {
        if (!this.isConnected) return;

        const amountInput = document.getElementById('stakeAmount');
        if (!amountInput) return;
        
        const amount = amountInput.value;
        
        if (!amount || parseFloat(amount) <= 0) {
            this.showNotification('Please enter a valid amount', 'warning');
            return;
        }

        try {
            this.showTransactionModal('Unstaking VLX Tokens');
            
            const amountWei = ethers.utils.parseEther(amount);
            await this.showTransactionStep('Processing unstake...');
            
            const tx = await this.contracts.STAKING.unstake(amountWei);
            const receipt = await this.waitForTransaction(tx);
            
            this.showNotification('Tokens unstaked successfully!', 'success');
            await this.loadUserData();
            await this.loadPlatformData();
            
        } catch (error) {
            console.error('Unstaking failed:', error);
            this.showNotification(`Unstaking failed: ${error.message}`, 'error');
        } finally {
            this.closeModal();
            amountInput.value = '';
        }
    }

    async claimRewards() {
        if (!this.isConnected) return;

        try {
            this.showTransactionModal('Claiming Rewards');
            await this.showTransactionStep('Claiming rewards...');
            
            const tx = await this.contracts.STAKING.claimRewards();
            const receipt = await this.waitForTransaction(tx);
            
            this.showNotification('Rewards claimed successfully!', 'success');
            await this.loadUserData();
            
        } catch (error) {
            console.error('Claim rewards failed:', error);
            this.showNotification(`Claim failed: ${error.message}`, 'error');
        } finally {
            this.closeModal();
        }
    }

    async vote(proposalId, support) {
        if (!this.isConnected) {
            this.showNotification('Please connect wallet first', 'warning');
            return;
        }

        try {
            this.showTransactionModal(`Voting ${support ? 'Yes' : 'No'} on Proposal`);
            await this.showTransactionStep('Submitting vote...');
            
            const tx = await this.contracts.GOVERNANCE.vote(proposalId, support);
            const receipt = await this.waitForTransaction(tx);
            
            this.showNotification('Vote submitted successfully!', 'success');
            await this.loadProposals();
            
        } catch (error) {
            console.error('Voting failed:', error);
            this.showNotification(`Voting failed: ${error.message}`, 'error');
        } finally {
            this.closeModal();
        }
    }

    async createProposal() {
        const title = document.getElementById('proposalTitle');
        const description = document.getElementById('proposalDescription');
        
        if (!title || !description) return;
        
        const titleValue = title.value;
        const descriptionValue = description.value;
        
        if (!titleValue || !descriptionValue) {
            this.showNotification('Please fill all fields', 'warning');
            return;
        }

        try {
            this.showTransactionModal('Creating Proposal');
            await this.showTransactionStep('Creating proposal...');
            
            const tx = await this.contracts.GOVERNANCE.createProposal(titleValue, descriptionValue);
            const receipt = await this.waitForTransaction(tx);
            
            this.showNotification('Proposal created successfully!', 'success');
            await this.loadProposals();
            
            // Clear form
            title.value = '';
            description.value = '';
            
        } catch (error) {
            console.error('Create proposal failed:', error);
            this.showNotification(`Proposal creation failed: ${error.message}`, 'error');
        } finally {
            this.closeModal();
        }
    }

    // Utility Methods
    updateWalletDisplay() {
        const walletBtn = document.getElementById('connectWalletBtn');
        const walletInfo = document.getElementById('walletInfo');
        const addressSpan = document.getElementById('walletAddress');
        
        if (!walletBtn || !walletInfo || !addressSpan) return;
        
        if (this.isConnected) {
            walletBtn.classList.add('hidden');
            walletInfo.classList.remove('hidden');
            
            const shortAddress = `${this.userAddress.substring(0, 6)}...${this.userAddress.substring(38)}`;
            addressSpan.textContent = shortAddress;
            
            // Update network badge
            const networkBadge = document.getElementById('networkBadge');
            if (networkBadge && CONFIG) {
                const network = Object.values(CONFIG.NETWORK).find(n => n.chainId === this.currentNetwork);
                networkBadge.textContent = network?.name || 'Unknown Network';
            }
            
        } else {
            walletBtn.classList.remove('hidden');
            walletInfo.classList.add('hidden');
        }
    }

    showTransactionModal(title) {
        const modal = document.getElementById('transactionModal');
        const modalTitle = document.getElementById('modalTitle');
        
        if (!modal || !modalTitle) return;
        
        modalTitle.textContent = title;
        modal.classList.remove('hidden');
        
        // Reset modal state
        const txIcon = document.getElementById('txIcon');
        const txMessage = document.getElementById('txMessage');
        const txHashLink = document.getElementById('txHashLink');
        
        if (txIcon) txIcon.className = 'fas fa-spinner fa-spin';
        if (txMessage) txMessage.textContent = 'Processing transaction...';
        if (txHashLink) txHashLink.classList.add('hidden');
    }

    async showTransactionStep(message) {
        const txMessage = document.getElementById('txMessage');
        if (txMessage) {
            txMessage.textContent = message;
        }
    }

    async waitForTransaction(tx) {
        // Show transaction hash
        const txHashLink = document.getElementById('txHashLink');
        const txMessage = document.getElementById('txMessage');
        
        if (txHashLink && CONFIG && CONFIG.NETWORK && CONFIG.NETWORK.TESTNET) {
            const explorer = CONFIG.NETWORK.TESTNET.explorer;
            txHashLink.href = `${explorer}/tx/${tx.hash}`;
            txHashLink.textContent = `View on Explorer`;
            txHashLink.classList.remove('hidden');
        }
        
        if (txMessage) {
            txMessage.textContent = 'Waiting for confirmation...';
        }
        
        // Wait for transaction
        const receipt = await tx.wait(CONFIG?.UI?.CONFIRMATION_BLOCKS || 1);
        
        // Update status
        const txIcon = document.getElementById('txIcon');
        if (txIcon) {
            txIcon.className = 'fas fa-check-circle';
            txIcon.style.color = 'var(--success)';
        }
        
        if (txMessage) {
            txMessage.textContent = 'Transaction confirmed!';
        }
        
        return receipt;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'error') icon = 'exclamation-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    showLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.remove('hidden');
        }
    }

    hideLoading() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.classList.add('hidden');
        }
    }

    closeModal() {
        const modal = document.getElementById('transactionModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    handleDisconnect() {
        this.isConnected = false;
        this.userAddress = null;
        this.updateWalletDisplay();
        this.showNotification('Wallet disconnected', 'info');
    }

    setMaxAmount() {
        const walletBalanceEl = document.getElementById('walletBalance');
        const stakeAmountInput = document.getElementById('stakeAmount');
        
        if (walletBalanceEl && stakeAmountInput) {
            const balance = parseFloat(walletBalanceEl.textContent) || 0;
            stakeAmountInput.value = balance;
        }
    }

    filterProposals(filter) {
        const proposals = document.querySelectorAll('.proposal-card');
        proposals.forEach(proposal => {
            const statusElement = proposal.querySelector('.proposal-status');
            if (statusElement) {
                const status = statusElement.textContent.toLowerCase();
                if (filter === 'all' || status === filter) {
                    proposal.style.display = 'block';
                } else {
                    proposal.style.display = 'none';
                }
            }
        });
    }

    startAutoRefresh() {
        if (CONFIG?.UI?.AUTO_REFRESH_INTERVAL) {
            setInterval(() => {
                if (this.isConnected) {
                    this.loadUserData();
                    this.loadPlatformData();
                }
            }, CONFIG.UI.AUTO_REFRESH_INTERVAL);
        }
    }
}

// Initialize platform when page loads
window.addEventListener('DOMContentLoaded', () => {
    generateParticles();
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
    
    // Initialize platform
    window.vaultx = new VaultXPlatform();
});

// Utility functions exposed globally
window.setMaxAmount = () => window.vaultx?.setMaxAmount?.() || null;
window.stakeTokens = () => window.vaultx?.stakeTokens?.() || null;
window.unstakeTokens = () => window.vaultx?.unstakeTokens?.() || null;
window.claimRewards = () => window.vaultx?.claimRewards?.() || null;
window.createProposal = () => window.vaultx?.createProposal?.() || null;
window.closeModal = () => window.vaultx?.closeModal?.() || null;
window.vote = (id, support) => window.vaultx?.vote?.(id, support) || null;
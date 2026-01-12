// VaultX Platform Configuration
const CONFIG = {
    // Network Configuration
    NETWORK: {
        MAINNET: {
            chainId: 1,
            name: 'Ethereum Mainnet',
            rpcUrl: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
            explorer: 'https://etherscan.io'
        },
        TESTNET: {
            chainId: 5,
            name: 'Goerli Testnet',
            rpcUrl: 'https://goerli.infura.io/v3/YOUR_INFURA_KEY',
            explorer: 'https://goerli.etherscan.io'
        },
        // Add other networks as needed
    },

    // Contract Addresses (Update these with your actual contract addresses)
    CONTRACTS: {
        VLX_TOKEN: '0x...', // VLX Token Address
        STAKING_POOL: '0x...', // Staking Contract Address
        GOVERNANCE: '0x...', // Governance Contract Address
    },

    // Default Settings
    SETTINGS: {
        DEFAULT_NETWORK: 5, // Goerli Testnet
        GAS_LIMIT: 300000,
        GAS_PRICE_MULTIPLIER: 1.2,
    },

    // UI Settings
    UI: {
        AUTO_REFRESH_INTERVAL: 30000, // 30 seconds
        CONFIRMATION_BLOCKS: 3,
    }
};

// ABI Definitions (Simplified - Replace with actual ABIs)
const ABI = {
    VLX_TOKEN: [
        "function balanceOf(address owner) view returns (uint256)",
        "function approve(address spender, uint256 amount) returns (bool)",
        "function transfer(address to, uint256 amount) returns (bool)",
        "function allowance(address owner, address spender) view returns (uint256)"
    ],

    STAKING_POOL: [
        "function stake(uint256 amount) external",
        "function unstake(uint256 amount) external",
        "function claimRewards() external",
        "function getUserStake(address user) view returns (uint256)",
        "function getPendingRewards(address user) view returns (uint256)",
        "function totalStaked() view returns (uint256)",
        "function getStakersCount() view returns (uint256)"
    ],

    GOVERNANCE: [
        "function createProposal(string title, string description) external",
        "function vote(uint256 proposalId, bool support) external",
        "function getProposals() view returns (tuple(uint256 id, string title, string description, uint256 votesFor, uint256 votesAgainst, uint256 endTime, bool executed)[])",
        "function getProposal(uint256 id) view returns (string, string, uint256, uint256, uint256, bool, bool)",
        "function hasVoted(uint256 proposalId, address voter) view returns (bool)"
    ]
};

// Export for use in script.js
window.CONFIG = CONFIG;
window.ABI = ABI;

window.SLG_CONFIG = {
  version: "v2.2-mainnet",
  chainId: 56,
  chainName: "BSC Mainnet",
  explorer: "https://bscscan.com",
  // Ordered by priority for CN/mobile users: domestic channels first, then the
  // official dataseeds, then an international failover pool. The page races the
  // head of this list and binds to the first endpoint that answers, so the order
  // below is what decides the winner on a normal connection.
  rpcUrls: [
    'https://bsc.mytokenpocket.vip',        // TokenPocket 官方通道
    'https://rpc-bsc.48.club',              // 48Club 国内节点
    'https://bsc-dataseed.bnbchain.org',    // BNB Chain 官方 dataseed
    'https://bsc-dataseed2.defibit.io',     // 币安 defibit2
    'https://bsc-dataseed3.defibit.io',     // 币安 defibit3
    'https://bsc-dataseed4.defibit.io',     // 币安 defibit4
    // ── 国际公共节点（故障转移池）──
    'https://bsc-rpc.publicnode.com',
    'https://bsc.publicnode.com',
    'https://bsc-dataseed-public.bnbchain.org',
    'https://bsc.nodereal.io',
    'https://bsc-dataseed.nariox.org',
    'https://1rpc.io/bnb',
    'https://bnb-mainnet.g.alchemy.com/public',
    'https://bsc.api.pocket.network',
    'https://bsc.meowrpc.com',
    'https://public-bsc.nownodes.io',
    'https://bsc-mainnet.public.blastapi.io',
    'https://bsc-dataseed1.bnbchain.org',
    'https://bsc-dataseed2.bnbchain.org',
    'https://bsc-dataseed3.bnbchain.org',
    'https://bsc-dataseed4.bnbchain.org',
    'https://bsc-dataseed.defibit.io',
    'https://bsc-dataseed.ninicoin.io'
  ],
  walletRpc: "https://bsc-dataseed.bnbchain.org",
  token: {
    slg: "0xdbb64ec2a453a612d0cc5001b6f15b0200000000",
    bni: "0x209e1c94a88318e2eae570bce87936589a90ffff",
    // SLG is a 0-decimal token: decimals() == 0 and totalSupply == 1e33.
    // Amounts are displayed in whole tokens, matching the wallet.
    // PriceHub still quotes per 1e18 raw units (slgUnit = 1e18), so USD value
    // stays raw * price / 1e18 and is independent of this display setting.
    slgDecimals: 0,
    bniDecimals: 18
  },
  pancake: {
    factory: "0xca143ce32fe78f1f7019d7d551a6402fc5350c73",
    router: "0x10ed43c718714eb63d5aa57b78b54704e256024e",
    wbnb: "0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c",
    bniPair: "0x04daaa7088ee209101f33198f2da86c05b539121",
    slgPair: "0x831ad208f9b17afe61945f854026522567ae39fa"
  },
  addresses: {
    priceHub: "0x0395fd7da5c4b35890f69e1e4ca90a5ec2866737",
    opsVault: "0xd8697b7c93235366972f21fe12975c3ae6ad3e7b",
    foundingDividend: "0x22f9307b379e8377575e9b5a156946e78802baa5",
    coFounderDividend: "0xe08fd988d62bf52091f86aebbd374cc3160c15d8",
    stakingPool: "0x49d67e2463b02e82cede93c7e202fb9ae1b64183",
    nodeProgram: "0xfae416dd1ad412f5d8fe8fd2633ff4213c035adb",
    // OSK 理财门禁适配器（合约读取 positionCount 判定质押资格）
    oskGate: "0x13493850075ea82aa6fefceaaa1aec2a09a76adf"
  }
};

window.SLG_ABI = {
  priceHub: [
    "function slgPriceUSD() view returns (uint256)",
    "function bnbPriceUSD() view returns (uint256)",
    "function spotSlgUsd() view returns (uint256)",
    "function anchorPrice() view returns (uint256)"
  ],

  pancakeFactory: [
    "function getPair(address tokenA, address tokenB) view returns (address)"
  ],

  pancakePair: [
    "function token0() view returns (address)",
    "function getReserves() view returns (uint112 reserve0, uint112 reserve1, uint32 blockTimestampLast)"
  ],

  pancakeRouter: [
    "function getAmountsOut(uint256 amountIn, address[] path) view returns (uint256[] amounts)"
  ],

  nodeProgram: [
    "function foundingPrice() view returns (uint256)",
    "function coFounderPrice() view returns (uint256)",
    "function foundingSold() view returns (uint256)",
    "function coFounderSold() view returns (uint256)",
    "function FOUNDING_SUPPLY() view returns (uint256)",
    "function COFOUNDER_SUPPLY() view returns (uint256)",
    "function salesPaused() view returns (bool)",
    "function foundingNodes(address holder) view returns (uint256)",
    "function coFounderNodes(address holder) view returns (uint256)",
    "function nodesOf(address holder) view returns (uint256 founding, uint256 coFounder)",
    "function remaining() view returns (uint256 founding, uint256 coFounder)",
    "function totalDonatedSLG() view returns (uint256)",
    "function buyFounding(address referrer) payable",
    "function buyCoFounder(address referrer) payable",
    "error SoldOut()",
    "error WrongPrice()",
    "error SalesPausedError()",
    "error ZeroAddress()",
    "error BadReferrer()",
    "error TransferFailed()",
    "error SwapFailed()",
    "error InvalidParams()"
  ],

  nodeDividend: [
    "function pending(address holder) view returns (uint256)",
    "function claim() returns (uint256)",
    "function nodeCount() view returns (uint256)",
    "function capacity() view returns (uint256)",
    "function totalDistributed() view returns (uint256)",
    "function totalClaimed() view returns (uint256)",
    "function holdersCount() view returns (uint256)",
    "error Unauthorized()",
    "error SoldOut()",
    "error ZeroAddress()",
    "error ZeroAmount()",
    "error NothingToClaim()",
    "error NoNodes()",
    "error InvalidParams()"
  ],

  stakingPool: [
    "function orders(address user) view returns (uint256 depositSLG, uint256 principalSLG, uint256 roundStart, uint256 earnedSLG, address referrer, bool active)",
    "function isMature(address user) view returns (bool)",
    "function canExit(address user) view returns (bool)",
    "function pendingReward(address user) view returns (uint256 amountSLG)",
    "function levelOf(address user) view returns (uint256 index, uint16 rateBps)",
    "function exitCapSLG(address user) view returns (uint256)",
    "function rewardCeilingSLG(address user) view returns (uint256)",
    "function earnedLifetimeSLG(address user) view returns (uint256)",
    "function yieldReserveSLG() view returns (uint256)",
    "function availableReserve() view returns (uint256)",
    "function minStakeSLG() view returns (uint256)",
    "function maxStakeSLG() view returns (uint256)",
    "function dailyRateBps() view returns (uint256)",
    "function roundDuration() view returns (uint256)",
    "function exitMultiple() view returns (uint16)",
    "function bniRateBps() view returns (uint16)",
    "function teamVolumeUSD(address user) view returns (uint256)",
    "function memberVolumeUSD(address user) view returns (uint256)",
    "function stakerCount() view returns (uint256)",
    "function totalPrincipalSLG() view returns (uint256)",
    "function totalRewardSLG() view returns (uint256)",
    "function totalDistributedSLG() view returns (uint256)",
    "function totalBuybackSLG() view returns (uint256)",
    "function totalForfeitedSLG() view returns (uint256)",
    "function unpaidRewardSLG(address user) view returns (uint256)",
    "function totalUnpaidSLG() view returns (uint256)",
    "function pendingBnb() view returns (uint256)",
    "function buyKillDogWithWbnb(uint256 minOut) returns (uint256)",
    "function swapPendingBnb(uint256 minOut) returns (uint256)",
    "function donateYield(uint256 amount)",
    "function wbnb() view returns (address)",
    "function directBps() view returns (uint16)",
    "function gen2Bps() view returns (uint16)",
    "function gen3to9Bps() view returns (uint16)",
    "function levelPoolBps() view returns (uint16)",
    "function opsBps() view returns (uint16)",
    "function foundingBps() view returns (uint16)",
    "function coFounderBps() view returns (uint16)",
    "function feeBps() view returns (uint16)",
    "function maxSlippageBps() view returns (uint16)",
    "function swapToleranceBps() view returns (uint256)",
    "function claimDeferred() returns (uint256)",
    "function isActiveStaker(address user) view returns (bool)",
    "function referrerOf(address user) view returns (address)",
    "function hasStaked(address user) view returns (bool)",
    "function levelThresholdUSD(uint256 index) view returns (uint256)",
    "function levelRateTierBps(uint256 index) view returns (uint16)",
    "function paused() view returns (bool)",
    "function oskGate() view returns (address)",
    "function stake(uint256 amount, address referrer)",
    "function exitAtCap()",
    "error OskNotQualified()",
    "error ZeroAmount()",
    "error ZeroAddress()",
    "error NoOrder()",
    "error BadReferrer()",
    "error ReferrerRequired()",
    "error ReferrerNotStaker()",
    "error ReferralCycle()",
    "error BelowMinimum()",
    "error AboveMaximum()",
    "error NotMature()",
    "error RenewalTooSmall(uint256 required)",
    "error ExitNotReady()",
    "error ExitAvailable()",
    "error TransferFailed()",
    "error InvalidParams()",
    "error InsufficientReserve()"
  ],

  opsVault: [
    "function getStats() view returns (uint256 accumulated, uint256 members, uint256 remaining, uint256 perShare)",
    "function getTokenStats(address token) view returns (uint256 accumulated, uint256 members, uint256 remaining, uint256 perShare)",
    "function oskToken() view returns (address)"
  ],

  erc20: [
    "function balanceOf(address owner) view returns (uint256)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function decimals() view returns (uint8)",
    "error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed)",
    "error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed)"
  ]
};

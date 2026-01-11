import { MongoClient } from "mongodb";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// 解决 __dirname 在 ES 模块中的问题
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 加载环境变量
dotenv.config({ path: path.resolve(__dirname, "../../.env.local") });

// 环境变量检查
if (!process.env.MONGODB_URI) {
  console.error("错误: 请设置 MONGODB_URI 环境变量");
  process.exit(1);
}

const uri = process.env.MONGODB_URI!;
const options = { maxPoolSize: 10 };
const client = new MongoClient(uri, options);

// Web3和加密货币相关的博客文章数据
const web3Posts = [
  {
    title: "区块链技术如何改变金融行业",
    content: `区块链技术是近年来最具革命性的创新之一，尤其在金融行业中展现出巨大的潜力。\n\n传统金融系统依赖于中心化的机构来处理交易，而区块链提供了一种去中心化的替代方案。通过分布式账本技术，所有参与者都可以访问相同的交易记录，这提高了透明度并减少了欺诈的可能性。\n\n区块链还可以降低跨境支付的成本和时间。传统的银行转账可能需要几天才能完成，而基于区块链的转账通常只需几分钟。此外，智能合约可以自动执行协议条款，减少人为干预的需求。\n\n尽管区块链技术仍处于早期阶段，但许多金融机构已经开始探索其应用。随着监管框架的完善和技术的成熟，我们可以期待看到更多基于区块链的金融服务出现。`
  },
  {
    title: "什么是DeFi？去中心化金融的未来",
    content: `去中心化金融（DeFi）是指建立在区块链上的金融应用程序，它们试图重建传统上由银行和其他金融机构提供的服务，但无需中介。\n\nDeFi的核心优势包括：\n\n- **无需许可**：任何人都可以参与，无论其地理位置或信用评分如何\n- **透明性**：所有交易都记录在区块链上，可供审查\n- **互操作性**：不同的DeFi应用程序可以相互组合，创造出新的金融产品\n\n目前，DeFi生态系统包括多种类型的协议：\n\n1. 借贷协议允许用户借出和借入资产\n2. 去中心化交易所（DEXs）允许直接的点对点交易\n3. 流动性挖矿协议奖励用户提供交易流动性\n4. 合成资产协议使用户能够获得各种资产的敞口\n\n尽管DeFi前景广阔，但也面临挑战，如智能合约漏洞、监管不确定性和用户体验复杂性。随着这些问题得到解决，DeFi有可能成为传统金融的重要补充甚至替代品。`
  },
  {
    title: "NFT艺术市场：机遇与风险并存",
    content: `非同质化代币（NFT）在2021年引起了巨大轰动，特别是与数字艺术相关的领域。NFT是一种独特的数字资产，代表了艺术品、音乐、视频或其他创意作品的所有权。\n\nNFT对艺术家的意义重大：\n\n- **直接销售**：艺术家可以直接向收藏家销售作品，无需画廊或经纪人\n- **版税收入**：许多NFT平台允许艺术家在每次转售时收取版税\n- **全球可达性**：数字平台使艺术家能够接触到全球范围内的买家\n\n然而，NFT市场也存在风险：\n\n- **环境影响**：某些区块链网络的能源消耗巨大\n- **投机泡沫**：价格波动剧烈，可能存在泡沫\n- **版权问题**：购买NFT通常不转移知识产权\n\n未来，NFT可能会超越艺术领域，扩展到游戏物品、房地产证明、身份验证等多个领域。随着技术的发展和市场的成熟，NFT可能会在数字经济中扮演更重要的角色。`
  },
  {
    title: "Web3的愿景：重新掌控你的数字身份",
    content: `Web3代表了互联网的下一个演进阶段，其核心理念是去中心化和用户赋权。与当前的Web2模式不同，在Web3中用户不再仅仅是平台的数据来源，而是真正拥有自己的数据和数字资产。\n\nWeb3的关键特征包括：\n\n- **用户所有权**：用户真正拥有自己的数据、内容和数字资产\n- **去中心化治理**：社区成员可以通过代币投票等方式参与平台治理\n- **隐私保护**：用户可以选择分享哪些数据，并从中获得收益\n- **开放协议**：基于开放标准的协议，避免平台锁定效应\n\n在Web3的世界里，数字身份将成为用户最重要的资产之一。用户将能够：\n\n1. 控制个人数据的访问权限\n2. 在不同平台间携带身份和声誉\n3. 从数据贡献中获得经济回报\n4. 参与去中心化自治组织（DAO）的决策\n\n虽然Web3仍处于早期发展阶段，但它有望重塑我们与互联网的关系，使网络更加公平、透明和用户友好。`
  },
  {
    title: "稳定币：加密货币世界的避风港",
    content: `稳定币是一种特殊类型的加密货币，旨在保持相对于特定资产（通常是法定货币）的稳定价值。它们在波动性极大的加密货币市场中发挥着重要作用。\n\n稳定币的类型包括：\n\n1. **法币抵押**：每枚代币由等值的传统货币（如美元）支持\n2. **商品抵押**：由黄金、石油等实物资产支持\n3. **加密抵押**：由其他加密货币支持\n4. **算法稳定币**：通过算法调节供应量来维持价格稳定\n\n稳定币的主要用途：\n\n- **交易媒介**：在加密货币交易所中作为交易对的基础货币\n- **价值储存**：在市场波动期间保护资产价值\n- **跨境汇款**：提供快速、低成本的国际转账\n- **DeFi应用**：作为借贷和收益农业的媒介\n\n尽管稳定币提供了价格稳定性，但它们也面临监管挑战。各国政府正在制定规则来监管稳定币，以防止洗钱和保护投资者。未来，合规的稳定币可能会在传统金融和加密经济之间发挥桥梁作用。`
  }
];

async function createWeb3Posts() {
  try {
    console.log("正在连接到MongoDB...");
    await client.connect();
    
    const db = client.db("post_db");
    const collection = db.collection("posts");
    
    console.log("开始插入Web3和加密货币相关的博客文章...");
    
    for (const post of web3Posts) {
      const existingPost = await collection.findOne({ title: post.title });
      
      if (existingPost) {
        console.log(`文章 "${post.title}" 已存在，跳过...`);
        continue;
      }
      
      const result = await collection.insertOne({
        ...post,
        createdAt: new Date().getTime(),
        id: uuidv4()
      });
      
      console.log(`成功添加文章: ${post.title}`);
    }
    
    console.log("所有Web3和加密货币相关的文章已添加完成！");
  } catch (error) {
    console.error("添加文章时发生错误:", error);
  } finally {
    await client.close();
    console.log("数据库连接已关闭");
  }
}

// 执行函数
createWeb3Posts();
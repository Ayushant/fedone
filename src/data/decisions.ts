
import { DecisionData } from '../types';

export const constraints = [
  "Each Salesman can cover maximum of 8-10 outlets per day considering the distances",
  "These outlets prefer visit of salesman twice every week.",
  "Your manpower budget for the salesman over the year should moderate at 6-7% of the annual sales.",
  "You cannot fire any Salesman within 6 months of their joining",
  "Salesman has local cluster knowledge but not the overall city knowledge",
  "The potential for sales for each of these 1500 outlets varies between 6000 per month to 60000 per month",
  "You cannot hire anyone at more than 20% higher than the median salary of the group",
  "The salary of best salesman in Cadbury's is very high can be given to only 20% of your manpower.",
  "You cannot hire the salesman on Mars payroll and they have to be on 3rd party payroll.",
  "Mars is uncompromising on quality principle which is hard to explain and execute from salesman on the ground.",
  "The performance of the cohort (freshers) (experienced) (moderate experience) will follow a bell curve (20-60-20)"
];

export const decisionSpecificConstraints: { [key: number]: string[] } = {
  2: [
    "The distributor must align with maintaining the quality of chocolates till the retail point which is sacrosanct & non-negotiable",
    "All distributors need to build storage & supply infrastructure of wooden enclosures, 24 running air conditioners, deep freezers, chill pads and shipper boxes all amounting to upfront investment of 2 Lacs in the infrastructure.",
    "The distributor margin will be 10% along with seasonal primary schemes and competitions",
    "The distributor will need a warehouse space of minimum 500 sq ft to deliver a business of 5 Lacs per month",
    "The distributor will need a four-wheeler supply van to accommodate the shipper boxes",
    "The distributor will need to keep at least 15 days of stock spread across various brands and maintain required market standard credit to retailers which could be in the ball park range of 15 days. Area Manager's call will be final on all of these parameters.",
    "The distributor will only service the assigned outlets in the geography decided by the Area Manager",
    "The distributor will need to ensure fill rates of minimum 90% for the orders received from the market and deliver the orders within 24 hours from receipt of order.",
    "Distributor will need to pass the secondary schemes & displays schemes decided by the company in the market and claim back the amount from the company in +1 month maximum from the month of disbursing them to the market.",
    "You cannot fire any distributor within 3 months on performance related issues."
  ],
  3: [
    "The territory is seeing a heavy infringement of chocolates of same brands in some SKU's from the grey channel as illegal import from Dubai.",
    "The schemes available for the salesman make the products expensive for the outlets compared to the illegal imports.",
    "Most outlets are reluctant to keep new brands for fear of low offtake and higher damages.",
    "Distributor does not want to give more than 15 days credit in the market.",
    "Outlet owners seek indefinite credit period and want to pay only after they have sold off the chocolates",
    "Some Outlet owners give orders to the salesman but refuse to pay at the time of delivery and thus return the order.",
    "Distributor is not ready to supply stocks until the load for the vehicle is minimum 40000 value of orders which means around 25 outlet orders per day.",
    "Your Salesman believe that this is an impossible task and cannot be achieved."
  ],
  4: [
    "Availability of Chillers in the warehouse is limited.",
    "Deployment of Chiller in any outlet needs to deliver a ROI of 10,000 sales per month.",
    "Damages received from the market is capped at 10% higher than Winter months by the Commercial Team,",
    "Overall category sales of chocolates dip by 10-15% in the summer months.",
    "Cadbury's does not shrink any distribution in summers.",
    "Distributor financials are not in the condition to put additional investment in form of credit in the market."
  ],
  5: [
    "'Galaxy Shubh Avsar' packs are late to the market which is now flooded with competition stock.",
    "At this time of the year, Retailer is interested in velocity of product due to short window.",
    "Retailers/Wholesalers return the unsold Gift Packs back to the company which results in a write off.",
    "The company has specified that the returns have to be lower than 5%",
    "This year Diwali is slower in offtakes ( 10%) comparison to last year for all brands."
  ],
  6: [
    "'Metro & Walmart can’t be stopped as they had bought inventory on an outright basis.",
    "You cannot match the prices that both these formats are giving in the market to lure retailers and wholesalers.",
    "Retailers/Wholesalers return the unsold Gift Packs back to the company which results in a write off.",
    "The distributor will not share anything from his margin as his ROI is already low",
    "You cannot afford to wait for the stocks from both these stores to keep penetrating and disturbing your entire market. You need to take action.",
    "Competition is not facing this challenge as their market operating prices are mostly not disturbed"
  ],
  7: [
    "Distributor has refused to extend any more credit.",
    "Convenios are unable to pay as their cash flow situation is tight therefore they are prioritizing payments to market leaders.",
    "Mars cannot bypass 'Sunshine' and supply stocks through another distributor.",
    "Mars gives an average of 5000 per Convenio as visibility charge for the end caps which are now filled with competition products.",
    "You can't afford to lose sales any more by waiting for the payments."
  ],
  8: [
    "Returns from the Retailers cannot be refused.",
    "Distributors working capital is super stretched and needs to be released.",
    "Top Talent Attrition is spiraling with rumors circulating.",
    "Frontend Salesman are lacking the confidence in the product to sell",
    "Competition is seizing the opportunity to poach talent and distributors"
  ]
};

export const decisionsData: DecisionData[] = [
  {
    number: 1,
    title: "",
    description: "Cover the top confectionary, bakery, supermarkets across NCR numbering 1500 in 3 to 6 months. These outlets are the key stores for Cadbury’s and are very snooty by nature. They are spread across cluster of North, East, West, South Delhi, Gurgaon, Faridabad, Noida, Greater Noida & Ghaziabad ( radius of 50 km from the centre of Delhi) . They are quite popular and known to everyone. The key to win in these stores is availability & display of the products and capturing the cash counters as chocolate is an impulse category.",
    timeLimit: 1800, // 30 minutes
    day: 1,
    options: [
      {
        id: "a",
        text: "Poach best salesmen from Cadbury",
        description: "Recruit top performers from the market leader with deep chocolate category knowledge",
        score: 2.5,
        reasoning: "High cost but immediate market penetration capabilities"
      },
      {
        id: "b", 
        text: "Recruit experienced from other food/non-food brands",
        description: "Hire seasoned sales professionals from adjacent categories",
        score: 7.5,
        reasoning: "Good experience but requires learning curve for chocolate category"
      },
      {
        id: "c",
        text: "Build team of freshers & moderate experience", 
        description: "Cost-effective mix of new graduates and mid-level professionals",
        score: 5,
        reasoning: "Cost effective but slow ramp-up and market learning"
      },
      {
        id: "d",
        text: "Mix of experienced, moderate, and freshers from food brands",
        description: "Balanced approach with varied experience levels from relevant categories",
        score: 10,
        reasoning: "Optimal balance for sustainable growth and knowledge transfer"
      }
    ]
  },
  {
    number: 1,
    title: "",
    description: "Cover the top confectionary, bakery, supermarkets across NCR numbering 1500 in 3 to 6 months. These outlets are the key stores for Cadbury’s and are very snooty by nature. They are spread across cluster of North, East, West, South Delhi, Gurgaon, Faridabad, Noida, Greater Noida & Ghaziabad ( radius of 50 km from the centre of Delhi) . They are quite popular and known to everyone. The key to win in these stores is availability & display of the products and capturing the cash counters as chocolate is an impulse category.",
    timeLimit: 1800, // 30 minutes
    day: 1,
    options: [
      {
        id: "a",
        text: "Poach best salesmen from Cadbury",
        description: "Recruit top performers from the market leader with deep chocolate category knowledge",
        score: 2.5,
        reasoning: "High cost but immediate market penetration capabilities"
      },
      {
        id: "b", 
        text: "Recruit experienced from other food/non-food brands",
        description: "Hire seasoned sales professionals from adjacent categories",
        score: 7.5,
        reasoning: "Good experience but requires learning curve for chocolate category"
      },
      {
        id: "c",
        text: "Build team of freshers & moderate experience", 
        description: "Cost-effective mix of new graduates and mid-level professionals",
        score: 5,
        reasoning: "Cost effective but slow ramp-up and market learning"
      },
      {
        id: "d",
        text: "Mix of experienced, moderate, and freshers from food brands",
        description: "Balanced approach with varied experience levels from relevant categories",
        score: 10,
        reasoning: "Optimal balance for sustainable growth and knowledge transfer"
      }
    ]
  },


  {
    number: 2,
    title: "",
    description: "Appoint 1 or preferably 2 distributors in all the clusters in the quarter. These distributors should have the relationship in the market with top outlets along with the financial strength and required storage, supply & sales infrastructure to service these outlets. You have the flexibility of tailoring a financial package for the distributor to ease their upfront investment in building the required cold chain infrastructure. Very few distributors will be interested in the distributorship owing to low volumes, high investment and low ROI.",
    timeLimit: 1800, // 30 minutes
    day: 2,
    options: [
      {
        id: "a",
        text: "Appoint a big & experienced related category distributor with solid financial muscle, relationships and required infrastructure but with wavering attitude towards maintenance of quality",
        description: "Large team with basic compensation for maximum market coverage",
        score: 4,
        reasoning: "Wide coverage but lower individual motivation due to basic pay"
      },
      {
        id: "b",
        text: "Appoint a big & experienced unrelated category distributor with solid financial muscle, relationships and required infrastructure but with wavering attitude towards maintenance of quality", 
        description: "Balanced team size with competitive market-rate compensation",
        score: 2,
        reasoning: "Optimal balance of coverage and motivation for performance"
      },
      {
        id: "c",
        text: "Appoint a mid size distributor with related category distributor with moderate financial muscle, relationships and required infrastructure with required  attitude towards maintenance of quality",
        description: "Smaller premium team with above-market compensation",
        score: 10,
        reasoning: "High individual quality but limited market coverage"
      },
      {
        id: "d",
        text: "Appoint a fresher distributor with no prior experience & little knowledge of the market but having financial muscle and extremely positive attitude towards quality",
        description: "Performance-based tiered compensation motivating excellence",
        score: 6,
        reasoning: "Creates strong performance culture and internal competition"
      },
       {
        id: "e",
        text: "Appoint a fresher distributor with good prior personal experience of distribution & little knowledge of the market but having financial muscle and extremely positive attitude towards quality",
        description: "Performance-based tiered compensation motivating excellence",
        score: 8,
        reasoning: "Creates strong performance culture and internal competition"
      }
    ]
  },
  {
    number: 3,
    title: "",
    description: "The distributor appointed by you has invested 1.5 lacs in making the infrastructure required to maintain the quality of chocolates for storage and supply. He is not satisfied with the sales plan to service only the top stores in his territory because he is concerned with his ROI. He has called you for a meeting to expand the distribution and thereby sales. You are supposed to make a robust plan to open more markets in the region however the danger is that in quest for expansion of stores, the quality and sales throughput may be compromised. The target is to open at least 500 stores in his territory to deliver a business of 10 Lacs per month.",
    timeLimit: 1800, // 30 minutes
    day: 3,
    options: [
      {
        id: "a",
        text: "You will seek additional subsidy budgets for the distributor from your Regional Manager to serve markets through vehicles with low order quantity.",
        description: "Established player with chocolate/confectionery experience but quality concerns",
        score: 4,
        reasoning: "Strong existing network but potential quality management issues"
      },
      {
        id: "b",
        text: "You will equalize the market price for the outlet owners compared to the illegal grey market imports thereby generating more orders from the market.",
        description: "Large distributor with financial strength but from different categories", 
        score: 2,
        reasoning: "Financial stability but lack of category-specific expertise"
      },
      {
        id: "c",
        text: "You will extend additional credit in the market and subsidize the additional investment from the distributor with additional budget approval from the Regional Manager.",
        description: "Medium-scale distributor with chocolate experience and quality emphasis",
        score: 6,
        reasoning: "Perfect balance of category expertise and quality management focus"
      },
      {
        id: "d", 
        text: "You will cover the market with ready stock unit delivery with no change in schemes and the constraint of 25 orders and 40000 sales value for the day.",
        description: "New player committed to quality but lacking market knowledge",
        score: 10,
        reasoning: "Quality assured but significant market knowledge and network gaps"
      },
      {
        id: "e",
        text: "You will target specific outlets with heavy competition presence and give preferential discounts to them ",
        description: "Individual with industry background starting own distribution",
        score: 8,
        reasoning: "Good compromise with personal expertise and fresh quality focus"
      }
    ]
  },
  {
    number: 4,
    title: "",
    description: "The availability gained by you over the last 6 months with rigorous efforts is under threat because of the approaching scorching summer of Delhi. Outlets don’t have the refrigeration space to accommodate chocolates as demand for Milk, Dahi, Butter, Cheese , Soft Drinks is peaking. Cadbury has their own chiller is most stores where they are selling more than 10,000 per month. With each passing day, the salesman are reporting that outlets who were giving orders in the winters have refused to place any order for the next 4 months of summers. Some outlets are ready to place orders but need a chiller but they are low on potential offtake. The distributor is worried because he had gained momentum in the winter along with increased sales which is now losing steam. He has called you to express his inability to carry on distributorship if the summer problem is not addressed. Time is running out fast and there is risk of losing 50 Lacs sales ( nearly 40% of your monthly average) every month.",
    timeLimit: 1800, // 30 minutes
    day: 4,
    options: [
      {
        id: "a",
        text: "You will seek additional schemes and promotions from the Regional Manager and Marketing Team which you think will convince the outlets to place orders.",
        description: "Introduce all Mars brands (Snickers, Mars, Twix, etc.) at once for maximum impact",
        score: 6,
        reasoning: "High visibility but resource strain and market confusion"
      },
      {
        id: "b",
        text: "You will hire Chillers from the second hand market for four months and place them in the outlets.",
        description: "Start with established premium brands to build market credibility",
        score: 8,
        reasoning: "Strong brand equity but limited market reach initially"
      },
      {
        id: "c",
        text: "You will increase the rate of opening new outlets to compensate loss of availability in existing outlets",
        description: "Introduce price-accessible versions to capture mass market",
        score: 4,
        reasoning: "Broad market appeal but potential brand dilution"
      },
      {
        id: "d",
        text: "You will fight with Commercial team to double the damage limit and seek subsidy for the distributor from the Regional Manager to throw additional credit of 30 days in the market.",
        description: "Focus all resources on establishing one strong brand before expanding",
        score: 2,
        reasoning: "Concentrated effort ensures strong market establishment"
      },
      {
        id: "e",
        text: "You will try to rent some space in the available chillers of the outlets by paying display money.",
        description: "Focus all resources on establishing one strong brand before expanding",
        score: 10,
        reasoning: "Concentrated effort ensures strong market establishment"
      }
    ]
  },
  {
    number: 5,
    title: "",
    description: "It is Diwali time and the company has launched its first ever Gift Pack ‘ Galaxy Shubh Avsar’ to compete with Cadbury’s Celebrations & Ferrero Rocher. The overall contribution of Gift Packs to the total chocolate sales during this time of the year is 20%. Cadbury is the market leader with 75% of this contribution and rest is shared between Ferrero, Nestle & Amul. The mandate for you is to become a clear No.2 in the Gift Pack segment. The Gift Pack is available in 250 gm & 500 gm configuration priced at 350 & 700 rupees. The pricing is 25% more premium to Cadbury’s celebrations. The average secondary scheme run by competition on Gift Packs is 12% over and above the Retailer Margin. You have been given a budget of 15% plus 5% on visibility gaining initiatives.",
    timeLimit: 1800, // 30 minutes
    day: 5,
    options: [
      {
        id: "a",
        text: "You will take a weighted distribution approach and target specific large retailers and pack them with inventory on back of higher trade scheme & visibility budget.",
        description: "Price above Cadbury to establish premium market position",
        score: 5,
        reasoning: "Strong margins but limited market penetration"
      },
      {
        id: "b",
        text: "You will take a numeric distribution approach and spread the stocks to large number of retailers to increase chances of offtakes from multiple points.",
        description: "Match market leader's pricing for direct competition",
        score: 7.5,
        reasoning: "Balanced approach enabling fair market competition"
      },
      {
        id: "c",
        text: "You will approach large wholesalers & liquidate large quantity of inventory with them at very high discounts.",
        description: "Aggressive pricing to gain quick market share",
        score: 2.5,
        reasoning: "Fast market entry but potential margin pressure"
      },
      {
        id: "d",
        text: "You will take a cluster specific ( weighted or numeric ) distribution approach to hedge the risk of returns and optimize chances of offtakes",
        description: "Offer smaller, affordable packs to capture price-sensitive consumers",
        score: 10,
        reasoning: "Smart market penetration strategy for emerging markets"
      }
    ]
  },
  {
    number: 6,
    title: "",
    description: "Metro Cash & Carry & Walmart  Cash & Carry had taken a lot inventory on outright( non returnable) sales basis at very high discounts from the company for Diwali & the winter season. Both of their sales has dropped and they are saddled with a lot of unsold stock. The Store Directors of both have decided to liquidate inventory in the open market at higher discounts thus disturbing the existing General Trade. You have been receiving complaints from existing wholesalers & large retailers of the market imbalance created by undercutting from the two formats. You have to restore the faith & trust of retailers and hold on to the sales as the distributor is also fuming and your targets for the quarter are not getting met. You have budget of 5% which you can utilize to build BTL visibility in the market.",
    timeLimit: 1800, // 30 minutes
    day: 6,
    options: [
      {
        id: "a",
        text: "You will immediately do ready stock and increase your coverage by 20% through aggressive new outlet opening.",
        description: "Traditional mass media approach with prime-time television slots",
        score: 10,
        reasoning: "Broad reach but high cost and declining TV viewership"
      },
      {
        id: "b",
        text: "You will utilize 5% visibility budget in equalizing the discounts from Metro & Walmart to key retailers and wholesalers.",
        description: "Modern approach targeting younger demographics through digital platforms",
        score: 7.5,
        reasoning: "Cost-effective and targeted but may miss traditional consumers"
      },
      {
        id: "c",
        text: "You will put massive pressure on the sales team to increase secondary in the market.",
        description: "Balanced approach combining TV, digital, print, and outdoor advertising",
        score: 5,
        reasoning: "Comprehensive reach across all consumer segments"
      },
      {
        id: "d",
        text: "You will highlight this to the management and wait for their directions to manage the issue.",
        description: "Focus on product trials through events, malls, and sampling campaigns",
        score: 2.5,
        reasoning: "Direct consumer engagement but limited scale"
      }
    ]
  },
  {
    number: 7,
    title: "",
    description: "Sunshine Pvt Ltd is the biggest distributor for the company in Delhi NCR. Lately he has stopped supplies to Convenios (Supermarkets located at Petrol bunks) because of the payment delays from them. The outstanding has reached 60 days. However the Convenio channel contributes to 30% of the total sales of Delhi NCR. The outlets have run out of stock. You are losing tertiary resulting in market share erosion which is defeating the purpose of advertising running on television. While consumers are asking for Mars Chocolates but buying Cadbury’s due to unavailability. This situation is helping the competition. The Regional Manager has called you to discuss the situation and is asking for possible solutions.",
    timeLimit: 1800, // 30 minutes
    day: 7,
    options: [
      {
        id: "a",
        text: "You propose an additional incentive on secondary sales to the convenios for the distributor.",
        description: "Prioritize organized retail chains for better margins and brand presentation",
        score: 2.5,
        reasoning: "Better margins but limited market coverage"
      },
      {
        id: "b",
        text: "You propose a high cash discount to convenios if they clear off the payments of Sunshine.",
        description: "Emphasize traditional retail for maximum market penetration",
        score: 5,
        reasoning: "Excellent market reach but margin pressure"
      },
      {
        id: "c",
        text: "You propose a cash incentive to salesman for them to follow up daily and collect payments from convenios.",
        description: "Equal focus on traditional, modern, and online retail channels",
        score: 7.5,
        reasoning: "Comprehensive distribution ensuring maximum availability"
      },
      {
        id: "d",
        text: "You propose a cost plus model for Sunshine to resume supplies to the convenios which will cost the company additional 4-5% on the bottomline. ",
        description: "Leverage online platforms for direct consumer reach",
        score: 10,
        reasoning: "Growing channel but limited current market share"
      }
    ]
  },
  {
    number: 8,
    title: "",
    description: "the company has had a bad quarter. The gift pack ‘Galaxy Shubh Avsar’ did not take off at all. The issue was the timing and the high price. Market rejected it outright. Post that mess, the sales tapered as the next 2 months after Diwali went in settling the returns from retailers and distributors. The distributors working capital got jammed as they paid to the company for the stocks but the retailers deferred or refused the payment due to unsold inventory. Result was total loss of primary and secondary sales. The salesmen at the front end were under extreme pressure from the retailers and distributors for returns while the management wanted to push stocks to the distributors and retailers. They got sandwiched in between and morale was at an all time low. The incentives dried up due to the prevailing situation with some of them resigning fearing termination due to non-performance. You have been tasked to recover the situation immediately by the Regional Manager.",
    timeLimit: 1800, // 30 minutes
    day: 8,
    options: [
      {
        id: "a",
        text: "You will lower the secondary targets for the territory by 30% for the next two months.",
        description: "Traditional metrics emphasizing quantity and top-line growth",
        score: 5,
        reasoning: "Clear metrics but may compromise profitability"
      },
      {
        id: "b",
        text: "You will announce a retention bonus for salesman who complete 1 year in the organization.",
        description: "Focus on competitive position and brand building metrics",
        score: 7.5,
        reasoning: "Strategic focus but may miss operational efficiency"
      },
      {
        id: "c",
        text: "You will plan an outbound trip and a reward & recognition program for the salesmen.",
        description: "Comprehensive metrics covering financial, customer, operational, and learning perspectives",
        score: 2.5,
        reasoning: "Holistic view ensuring balanced business growth"
      },
      {
        id: "d",
        text: "You will propose a incentive plan delinking targets and implement ‘ earn as much as you can sell’ i.e per piece incentive.",
        description: "Consumer-centric approach focusing on satisfaction and repeat purchase",
        score: 10,
        reasoning: "Customer focus but may miss broader business metrics"
      }
    ]
  }
];

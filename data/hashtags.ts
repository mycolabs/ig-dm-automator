export interface HashtagGroup {
  id: number;
  name: string;
  hashtags: string[];
  description: string;
}

export const hashtagGroups: HashtagGroup[] = [
  {
    id: 1,
    name: 'DM Automation Core',
    description: 'Primary hashtags for DM automation content',
    hashtags: [
      '#DMAutomation',
      '#InstagramAutomation',
      '#DMTemplates',
      '#InstagramDMs',
      '#DMReplyScripts',
      '#AutomatedDMs',
      '#InstagramMarketing',
      '#SocialMediaAutomation',
      '#DMStrategy',
      '#InstagramTools'
    ]
  },
  {
    id: 2,
    name: 'Business Growth',
    description: 'Hashtags for business growth and scaling',
    hashtags: [
      '#BusinessGrowth',
      '#Entrepreneurship',
      '#SmallBusiness',
      '#BusinessTips',
      '#OnlineBusiness',
      '#BusinessStrategy',
      '#GrowYourBusiness',
      '#BusinessOwner',
      '#EntrepreneurLife',
      '#BusinessSuccess'
    ]
  },
  {
    id: 3,
    name: 'Instagram Marketing',
    description: 'Instagram-specific marketing hashtags',
    hashtags: [
      '#InstagramMarketing',
      '#InstagramGrowth',
      '#InstagramTips',
      '#InstagramStrategy',
      '#InstagramBusiness',
      '#IGMarketing',
      '#InstagramSeller',
      '#InstagramCreator',
      '#IGGrowth',
      '#InstagramTips'
    ]
  },
  {
    id: 4,
    name: 'Lead Generation',
    description: 'Hashtags focused on lead generation and conversion',
    hashtags: [
      '#LeadGeneration',
      '#LeadConversion',
      '#SalesTips',
      '#SalesStrategy',
      '#ConvertLeads',
      '#SalesFunnel',
      '#LeadNurturing',
      '#SalesAutomation',
      '#CustomerAcquisition',
      '#SalesGrowth'
    ]
  },
  {
    id: 5,
    name: 'Creator & Influencer',
    description: 'Hashtags for content creators and influencers',
    hashtags: [
      '#ContentCreator',
      '#InfluencerMarketing',
      '#CreatorEconomy',
      '#ContentCreatorLife',
      '#InfluencerTips',
      '#CreatorBusiness',
      '#ContentMarketing',
      '#DigitalCreator',
      '#CreatorTips',
      '#InfluencerLife'
    ]
  },
  {
    id: 6,
    name: 'E-commerce & Selling',
    description: 'Hashtags for online sellers and e-commerce',
    hashtags: [
      '#OnlineSeller',
      '#Ecommerce',
      '#OnlineStore',
      '#SellOnline',
      '#DigitalProducts',
      '#OnlineSales',
      '#EcommerceTips',
      '#OnlineBusiness',
      '#SellOnInstagram',
      '#OnlineEntrepreneur'
    ]
  },
  {
    id: 7,
    name: 'Productivity & Time Management',
    description: 'Hashtags about saving time and productivity',
    hashtags: [
      '#Productivity',
      '#TimeManagement',
      '#WorkSmarter',
      '#ProductivityTips',
      '#TimeSaving',
      '#Efficiency',
      '#Automation',
      '#ProductivityHacks',
      '#WorkLifeBalance',
      '#ProductivityTools'
    ]
  },
  {
    id: 8,
    name: 'Indian Business',
    description: 'India-specific business hashtags',
    hashtags: [
      '#IndianBusiness',
      '#StartupIndia',
      '#MakeInIndia',
      '#DigitalIndia',
      '#IndianEntrepreneur',
      '#IndiaBusiness',
      '#StartupIndia',
      '#IndianStartup',
      '#BusinessInIndia',
      '#IndianCreator'
    ]
  },
  {
    id: 9,
    name: 'Marketing & Sales',
    description: 'General marketing and sales hashtags',
    hashtags: [
      '#Marketing',
      '#DigitalMarketing',
      '#MarketingStrategy',
      '#MarketingTips',
      '#Sales',
      '#SalesTips',
      '#MarketingHacks',
      '#GrowthMarketing',
      '#MarketingTools',
      '#SalesStrategy'
    ]
  },
  {
    id: 10,
    name: 'Success & Motivation',
    description: 'Motivational and success-focused hashtags',
    hashtags: [
      '#Success',
      '#Motivation',
      '#BusinessSuccess',
      '#EntrepreneurMotivation',
      '#SuccessMindset',
      '#BusinessMotivation',
      '#AchieveSuccess',
      '#SuccessTips',
      '#Motivational',
      '#SuccessStory'
    ]
  }
];

// Quick access to all hashtags combined (for easy copying)
export const getAllHashtags = (): string[] => {
  return hashtagGroups.flatMap(group => group.hashtags);
};

// Get hashtags by group name
export const getHashtagsByGroup = (groupName: string): string[] => {
  const group = hashtagGroups.find(g => g.name === groupName);
  return group ? group.hashtags : [];
};


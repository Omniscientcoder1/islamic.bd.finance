export interface Blog {
    id: string;
    title: string;
    description: string;
    image: string;
    externalUrl: string;
  }
  
  export const blogs: Blog[] = [
    {
      id: '1',
      title: 'Bangladesh Finance partners with Intercontinental Dhaka for airport lounge access',
      description: 'Bangladesh Finance has partnered strategically with InterContinental Dhaka, enabling its clients and employees to access the luxurious Balaka Executive Lounge at Hazrat Shahjalal International Airport',
      image: '/images/blog/balaka.jpg',
      externalUrl: 'https://bd.finance/bangladesh_finance__balaka/' // Example external link
    },
    {
      id: '2',
      title: 'Bangladesh Finance and PalmPay start a strategic collaboration',
      description: "Bangladesh Finance, a leading financial institution, and PalmPay Limited, a prominent fintech innovator that's currently operating in multiple countries, headquarters in London and China, are pleased to announce a strategic partnership aimed at revolutionising access to consumer electronics in Bangladesh through a new digital loan facility.",
      image: '/images/blog/palmpay.png',
      externalUrl: 'https://bd.finance/bangladesh-finance-and-palmpay-collaboration/'
    },
    {
      id: '3',
      title: 'React Performance Optimization',
      description: 'Learn how to make your React apps faster...',
      image: '/images/blog3.jpg',
      externalUrl: 'https://react.dev/learn'
    }
  ];
  
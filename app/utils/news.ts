export interface NewsItem {
    id: string;
    title: string;
    description: string;
    image: string;
    externalUrl: string;
  }
  
  export const news: NewsItem[] = [
    {
      id: '1',
      title: 'Bangladesh Finance partners with Jatri for exclusive nationwide transport services',
      description: 'Bangladesh Finance has entered into a strategic partnership with Jatri, a leading provider of transportation solutions, to offer exclusive nationwide transport services to its clients and employees.',
      image: '/images/blog/jatri.png',
      externalUrl: 'https://bd.finance/bangladesh-finance-and-atri/'
    },
    {
      id: '2',
      title: 'আবারও টেকসই আর্থিক প্রতিষ্ঠানের স্বীকৃতি পেল বাংলাদেশ ফাইন্যান্স',
      description: 'এবারও টেকসই আর্থিক প্রতিষ্ঠানের স্বীকৃতি পেয়েছে বাংলাদেশ ফাইন্যান্স লিমিটেড। এ নিয়ে টানা দুইবার এই কৃতিত্ব অর্জন করল প্রতিষ্ঠানটি। ',
      image: '/images/blog/tekshoi.webp',
      externalUrl: 'https://bd.finance/%e0%a6%86%e0%a6%ac%e0%a6%be%e0%a6%b0%e0%a6%93-%e0%a6%9f%e0%a7%87%e0%a6%95%e0%a6%b8%e0%a6%87-%e0%a6%86%e0%a6%b0%e0%a7%8d%e0%a6%a5%e0%a6%bf%e0%a6%95-%e0%a6%aa%e0%a7%8d%e0%a6%b0%e0%a6%a4%e0%a6%bf/'
    },
    {
      id: '3',
      title: 'Wired Innovation',
      description: 'Wired covers the latest innovation...',
      image: '/images/news3.jpg',
      externalUrl: 'https://www.wired.com'
    }
  ];
  
import React from 'react'
import './index.css'
import CardContainer, { type CardData } from './components/CardContainer'

function App() {
  // Testimonial data
  const testimonials: CardData[] = [
    {
      id: 1,
      clientName: "Annette Black",
      clientRole: "Chief Creative at Netflix",
      clientImage: "https://i.pravatar.cc/150?img=1",
      testimonial: "Dolo is one of the BEST web designers I've ever worked with professionally. I am a repeat customer who continues to work with Zaist because of his talent/ skills, great customer service, work ethic, and attention to detail.",
      companyName: "NETFLIX",
      backgroundColor: "#FFF5E6"
    },
    {
      id: 2,
      clientName: "Annette Black",
      clientRole: "Chief Engineer at Google",
      clientImage: "https://i.pravatar.cc/150?img=2",
      testimonial: "This guy is true professional and very experienced in migration and server configuration. He was able to complete my order in time and as per agreed scope. Highly recommend!",
      companyName: "Google",
      backgroundColor: "#E8F5E9"
    },
    {
      id: 3,
      clientName: "Annette Black",
      clientRole: "Chief at Youtube",
      clientImage: "https://i.pravatar.cc/150?img=3",
      testimonial: "Working with dolo was a great experience, understanding person, fast response time does his work with honestly, experienced, a problem solver. Gives it his all. I highly recommend him for providing beyond of high quality service.",
      companyName: "youtube",
      backgroundColor: "#F3E5F5"
    },
    {
      id: 4,
      clientName: "Annette Black",
      clientRole: "VP at Amazon",
      clientImage: "https://i.pravatar.cc/150?img=4",
      testimonial: "Less than 24h turn around. Fast communication. But exactly as I asked. Great experience around a perfect experience.",
      companyName: "amazon",
      backgroundColor: "#FFF3E0"
    },
    {
      id: 5,
      clientName: "Annette Black",
      clientRole: "Product Manager at Microsoft",
      clientImage: "https://i.pravatar.cc/150?img=5",
      testimonial: "Excellent work! Very professional and delivered exactly what was needed. Will definitely work together again.",
      companyName: "Microsoft",
      backgroundColor: "#E3F2FD"
    },
    {
      id: 6,
      clientName: "Annette Black",
      clientRole: "Design Lead at Apple",
      clientImage: "https://i.pravatar.cc/150?img=6",
      testimonial: "Outstanding attention to detail and great communication throughout the project. Highly recommended!",
      companyName: "Apple",
      backgroundColor: "#FCE4EC"
    }
  ];

  return (
    <CardContainer cards={testimonials} />
  )
}

export default App

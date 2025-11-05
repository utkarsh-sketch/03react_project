import './App.css'
// import Card from './Card'
import Card from './comp/Card'

function App() {
  return (
    <>
      <div className="text-3xl font-bold text-green-600">
        Tailwind is working perfectly 🌿
      </div>
      <div className="flex flex-wrap gap-6 justify-center mt-8">
        <Card
          title="Modern Design Solutions"
          description="Discover cutting-edge design patterns and UI components that elevate your digital experiences."
          image="https://picsum.photos/400/300?random=90"
          tag="Featured"
          views={234}
        />
        <Card
          title="Elegant Dashboard UI"
          description="A sleek, responsive dashboard layout made with Tailwind and React."
          image="https://picsum.photos/400/300?random=77"
          tag="Trending"
          views={512}
        />

        <Card
          title="Minimal Portfolio"
          description="Showcase your projects with clean design and fluid animations."
          image="https://picsum.photos/400/300?random=42"
          tag="New"
          views={189}
        />
      </div>
    </>
  )
}

export default App
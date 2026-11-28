import Loader from "@/components/Loader"
import Tunnel from "@/components/Tunnel"
import Intro from "@/components/Intro"
import WorkList from "@/components/WorkList"
import Skills from "@/components/Skills"
import Experience from "@/components/Experience"
import About from "@/components/About"
import Highlights from "@/components/Highlights"
import Contact from "@/components/Contact"
import Awards from "@/components/Awards"

// Put your 9 images in /public/images and list them here (any order).
const IMAGES = ["1.png", "2.jpg", "3.png", "4.png", "5.png", "6.png", "8.jpg", "8.png", "9.png"].map((f) => "/images/" + f)

export default function Page() {
  return (
    <main id="top">
      <Loader />
      <Tunnel images={IMAGES} />
      <Intro />
      <WorkList />
      <Skills />
      <Experience />
      <About />
      {/* <Highlights /> */}
      <Awards />
      <Contact />
    </main>
  )
}

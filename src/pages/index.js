import Header from "../components/Header";
import Homesection from "../components/Homesection";

export default function Home() {
  return (
    <div>
      <Header activePage="home" />
      <Homesection />
    </div>
  );
}
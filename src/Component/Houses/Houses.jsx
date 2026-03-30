import "../Houses/Houses.css";
import village from "../../assets/village.avif.jpg";
import village1 from "../../assets/village1.avif.jpg";
import village2 from "../../assets/village2.avif.jpg";
import villa from "../../assets/villa.jpg";
import villa1 from "../../assets/villa1.jpg";
import villa3 from "../../assets/villa3.jpg";
import huthouse from "../../assets/huthouse.jpg";
import huthouse1 from "../../assets/huthouse1.jpg";
import huthouse2 from "../../assets/huthouse2.jpg";
import house from "../../assets/house.jpg";
import house1 from "../../assets/houseKichen.jpg";
import house2 from "../../assets/houseliving.jpg";
import { Card } from "../Card/Card";

export const Houses = () => {
  return (
    <div id="houses">
      <Card
        image1={house}
        image2={house1}
        image3={house2}
        title={"3BHK Villa in Jhansi"}
        price={"40,000"}
      />

      <Card
        image1={villa}
        image2={villa1}
        image3={villa3}
        title={"3BHK Villa in Lucknow"}
        price={"50,000"}
      />
      <Card
        image1={village}
        image2={village1}
        image3={village2}
        title={"3BHK Villa in Jhansi"}
        price={"30,000"}
      />
      <Card
        image1={huthouse}
        image2={huthouse1}
        image3={huthouse2}
        title={"3BHK Villa in Jhansi"}
        price={"40,000"}
      />
    </div>
  );
};

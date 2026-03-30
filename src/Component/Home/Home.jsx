import { Card } from "../Card/Card";
import "../Home/Home.css";
import house from "../../assets/house.jpg";
import house1 from "../../assets/houseKichen.jpg";
import house2 from "../../assets/houseliving.jpg";
import farmhouse from "../../assets/farmhouse.jpg";
import farmhouse1 from "../../assets/farmhouse1.jpg";
import farmhouse2 from "../../assets/farmhouse2.jpg";
import air1 from "../../assets/air1.avif.jpg";
import air2 from "../../assets/air2.avif.jpg";
import air3 from "../../assets/air3.avif.jpg";
import hut1 from "../../assets/hut1.avif.jpg";
import hut2 from "../../assets/hut2.avif.jpg";
import hut3 from "../../assets/hut3.avif.jpg";
import huthouse from "../../assets/huthouse.jpg";
import huthouse1 from "../../assets/huthouse1.jpg";
import huthouse2 from "../../assets/huthouse2.jpg";
import mountain from "../../assets/mountain.avif.jpg";
import mountain1 from "../../assets/mountain1.avif.jpg";
import mountain2 from "../../assets/mountain2.avif.jpg";
import old from "../../assets/old.avif.jpg";
import old1 from "../../assets/old1.avif.jpg";
import old2 from "../../assets/old2.avif.jpg";
import poolhouse from "../../assets/poolhouse.jpg";
import poolhouse2 from "../../assets/poolhouse2.jpg";
import room from "../../assets/room.jpg";
import room1 from "../../assets/room1.jpg";
import room2 from "../../assets/room2.jpg";
import roomhouse from "../../assets/roomhouse.avif.jpg";
import roomhouse1 from "../../assets/roomhouse1.avif.jpg";
import roomhouse2 from "../../assets/roomhouse2.avif.jpg";
import roomnew from "../../assets/roomnew.avif.jpg";
import roomnew1 from "../../assets/roomnew1.avif.jpg";
import roomnew2 from "../../assets/roomnew2.avif.jpg";
import ski from "../../assets/ski.avif.jpg";
import ski1 from "../../assets/ski1.avif.jpg";
import ski2 from "../../assets/ski2.avif.jpg";
import villa from "../../assets/villa.jpg";
import villa1 from "../../assets/villa1.jpg";
import villa3 from "../../assets/villa3.jpg";
import village from "../../assets/village.avif.jpg";
import village1 from "../../assets/village1.avif.jpg";
import village2 from "../../assets/village2.avif.jpg";

export const Home = () => {
  return (
    <div id="home">
      <Card
        image1={house}
        image2={house1}
        image3={house2}
        title={"3BHK Villa in Jhansi"}
        price={"40,000"}
      />
      <Card
        image1={farmhouse2}
        image2={farmhouse1}
        image3={farmhouse}
        title={"1BHK FarmHouse in lucknow"}
        price={"60,000"}
      />
      <Card
        image1={air1}
        image2={air2}
        image3={air3}
        title={"3BHK Villa in Goa"}
        price={"40,000"}
      />
      <Card
        image1={hut1}
        image2={hut2}
        image3={hut3}
        title={"3BHK modern flat in Mumbai"}
        price={"80,000"}
      />
      <Card
        image1={huthouse}
        image2={huthouse1}
        image3={huthouse2}
        title={"3BHK Villa in Jhansi"}
        price={"40,000"}
      />
      <Card
        image1={mountain}
        image2={mountain1}
        image3={mountain2}
        title={"1BHK Flat in Shimla"}
        price={"60,000"}
      />
      <Card
        image1={old}
        image2={old1}
        image3={old2}
        title={"1BHK 2nd floor in jhansi"}
        price={"40,000"}
      />
      <Card
        image1={poolhouse}
        image2={poolhouse2}
        title={"1BHK pool house in Goa"}
        price={"40,000"}
      />
      <Card
        image1={room}
        image2={room1}
        image3={room2}
        title={"3BHK Villa in Mumbai"}
        price={"40,000"}
      />
      <Card
        image1={roomhouse}
        image2={roomhouse1}
        image3={roomhouse2}
        title={"2BHK house in Delhi"}
        price={"50,000"}
      />
      <Card
        image1={ski}
        image2={ski1}
        image3={ski2}
        title={"3BHK Villa in Manali"}
        price={"60,000"}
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
        image1={roomnew}
        image2={roomnew1}
        image3={roomnew2}
        title={"3BHK Villa in Lonawala"}
        price={"10,000"}
      />
      
    </div>
  );
};

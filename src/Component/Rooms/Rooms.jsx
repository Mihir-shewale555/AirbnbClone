import "../Rooms/Rooms.css";
import { Card } from "../Card/Card";
import air1 from "../../assets/air1.avif.jpg";
import air2 from "../../assets/air2.avif.jpg";
import air3 from "../../assets/air3.avif.jpg";
import old from "../../assets/old.avif.jpg";
import old1 from "../../assets/old1.avif.jpg";
import old2 from "../../assets/old2.avif.jpg";
import room from "../../assets/room.jpg";
import room1 from "../../assets/room1.jpg";
import room2 from "../../assets/room2.jpg";
import roomhouse from "../../assets/roomhouse.avif.jpg";
import roomhouse1 from "../../assets/roomhouse1.avif.jpg";
import roomhouse2 from "../../assets/roomhouse2.avif.jpg";
import roomnew from "../../assets/roomnew.avif.jpg";
import roomnew1 from "../../assets/roomnew1.avif.jpg";
import roomnew2 from "../../assets/roomnew2.avif.jpg";

export const Rooms = () => {
  return (
    <div id="rooms">
      <Card
        image1={air1}
        image2={air2}
        image3={air3}
        title={"3BHK Villa in Goa"}
        price={"40,000"}
      />
      <Card
        image1={old}
        image2={old1}
        image3={old2}
        title={"1BHK 2nd floor in jhansi"}
        price ={"40,000"}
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
        image1={roomnew}
        image2={roomnew1}
        image3={roomnew2}
        title={"3BHK Villa in Lonawala"}
        price={"10,000"}
      />
    </div>
  );
};

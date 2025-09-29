import React from "react";
import Header from "../../components/Header";
import GlitchText from "@/components/GlitchText";
type Props = {};

export default function NotFound() {
  return (
    <div>
      <Header />
      <div className="bg-black h-screen flex flex-col items-center">
        <img src="./spaceship.jpg" alt="spaceship"/>
        <GlitchText
          speed={1}
          enableShadows={true}
          enableOnHover={false}
          className="custom-class"
        >
         PAGE NOT FOUND
        </GlitchText>
      </div>
    </div>
  );
}

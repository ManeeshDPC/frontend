import React from 'react'

type Props = {
    image: string;
    imgh: string;
    imgw: string;
    imgp: string;
    text: string;
    texth: string;
    textw: string;
}

const Company_Page_Cards = (props: Props) => {
  return (
    <div className='w-[12.19vw] h-[11.53vw] rounded-[0.65vw] bg-[#E0F4FF] pt-[1.77vw]'>
        <div className={`w-[4.54vw] h-[4.41vw] rounded-[0.65vw] bg-[#0073B0] ${props.imgp} ml-[3.82vw]`}>
            <img src={props.image} className={`${props.imgh} ${props.imgw} mx-auto`}/>
        </div>
        <p className={`${props.textw} ${props.texth} font-normal text-[0.98vw] leading-[1.38vw] text-center mx-auto mt-[1vw] text-[#1F2A30]`}>{props.text}</p>
    </div>
  )
}

export default Company_Page_Cards
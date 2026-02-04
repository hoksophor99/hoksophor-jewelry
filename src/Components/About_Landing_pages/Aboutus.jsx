import React from 'react'
import About_img from '../../assets/images/About.png';

const Aboutus = () => {
  return (
    <section className="w-full bg-white p-20 mt-15">

    {/* Title */}
        <h2 className="text-center lg:text-right lg:mr-32  text-4xl md:text-5xl font-semibold tracking-[0.25em]  bg-linear-to-r from-[#D5C6AD] to-[#666666] bg-clip-text text-transparent mb-16">
            About Us
        </h2>

    {/* Beige background container */}
        <div
            className="
            max-w-7xl mx-auto 
            bg-[#f1eade]
            rounded-3xl 
            px-6 md:px-12 
            py-20
            mt-20
            grid 
            grid-cols-1 
            lg:grid-cols-2 
            gap-10
            relative 
            overflow-visible
            "
        >

            {/* Image */}
            <div
            className="
                flex justify-center 
                lg:justify-start
                relative
                lg:-mt-70  
            "
            >
            <img
                src={About_img}
                alt="About"
                className="
                w-[300px] 
                sm:w-[350px]
                md:w-[380px]
                lg:w-[420px]
                h-[450px] md:h-[550px]
                object-cover 
                rounded-3xl 
                shadow-lg
                "
            />
            </div>

            {/* Text Section */}
            <div className="flex flex-col justify-center">
            <p className="text-[#5f5346] text-[17px] leading-relaxed mb-8">
                At Lumina Royale Collection, we create jewelry designed to shine
                with modern sophistication. Our pieces blend clean design, refined
                craftsmanship, and enduring quality to bring you timeless essentials
                that elevate every moment. From the sparkle of precision-cut stones
                to the smooth contours of our metalwork, each creation reflects our
                mission: to bring accessible luxury and effortless elegance to those
                who appreciate beauty in its finest form.
            </p>

            <button
                className="
                border border-black 
                px-6 py-3 
                rounded-tr-[15px] 
                rounded-bl-[15px] 
                text-sm tracking-wide 
                hover:bg-black hover:text-white 
                transition
                w-fit
                "
            >
                MORE ABOUT ME
            </button>
            </div>

        </div>

    </section>
  )
}

export default Aboutus

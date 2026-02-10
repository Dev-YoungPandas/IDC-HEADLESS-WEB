import React, { useState, useEffect } from 'react';
import { FiArrowUpRight } from "react-icons/fi";

import Marquee from "react-fast-marquee";
import gsap from 'gsap';

const DanMaxPage = () => {
    const [pageData, setPageData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

     useEffect(() => {
        const fetchDanPage = async () => {
            const query = `
        query GetDanPage {
          pageBy(uri: "/dan-max/") {
            id
            title
            slug
            date
            dan {
              photographerName
              centerImage {
                id
                sourceUrl
                altText
                mediaDetails {
                  width
                  height
                }
              }
              frontPageHeading1
              frontPageHeading2
              frontPageHeading3
              frontPageHeading4
              section2Paragraph
              section2Heading1
              section2Heading2
              section2Heading3
              section2Heading4
              section2Button
              section2Images{
                 id
                 sourceUrl
                }
                 section2Image2{
                   id
                  sourceUrl
                     }
              section2Image3{
                id
                sourceUrl
              }
              section2Image4{
                id
                sourceUrl
              }
            }
          }
        }
      `;

            try {
                // ✅ CHANGE: Apne Vercel API route ko use karo
                const apiUrl = process.env.NODE_ENV === 'production' 
                    ? '/api/graphql'  // Production mein
                    : 'https://idc.co.nz/headless/graphql'; // Development mein

                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ query })
                });

                const { data } = await response.json();
                console.log(data, 'Data')
                setPageData(data.pageBy);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchDanPage();
    }, []);

    useEffect(() => {
        gsap.fromTo(".photographer-name",
            {
                y: 100,
                opacity: 0,
                color:"white"
            },
            {
                y: 0,
                color:"red",

                opacity: 1,
                duration: 1,
                delay: 1
            }

        )
    }, [])

    // Loading State
    if (loading) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-900">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white mx-auto mb-4"></div>
                    <p className="text-white text-xl">Loading...</p>
                </div>
            </div>
        );
    }

    // Error State
    if (error) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-red-900">
                <div className="text-center text-white">
                    <h2 className="text-3xl font-bold mb-4">⚠️ Error</h2>
                    <p className="text-xl">{error}</p>
                </div>
            </div>
        );
    }

    // No Data State
    if (!pageData || !pageData.dan) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-gray-800">
                <p className="text-white text-xl">No data found</p>
            </div>
        );
    }

    const { dan } = pageData;

    return (
        <div className='w-full'>
            {/* Hero Section */}
            <div className='w-full h-[135vh] relative overflow-hidden'>
                {/* Background Image */}
                {dan.centerImage && (
                    <img
                        className='w-full h-full top-0 z-10 absolute object-cover'
                        src={dan.centerImage.sourceUrl}
                        alt={dan.centerImage.altText || dan.photographerName}
                    />
                )}

                {/* Content Overlay */}
                <div className='z-20 flex flex-col justify-between relative top-[10vmax] w-full h-[42vmax]'>
                    {/* Photographer Name */}
                    <h1 className='photographer-name text-[6vmax] ml-[3vmax] mix-blend-difference font-bold uppercase text-white relative'>
                        {dan.photographerName || 'Dan Max'}
                    </h1>

                    {/* Bottom Headings */}
                    <div className='w-full px-[2vw] flex items-center justify-between h-[10vh]'>
                        <h3 className='text-[1.2vw] uppercase text-white'>
                            {dan.frontPageHeading1 || 'Explore Dan Work'}
                        </h3>

                        <h3 className='text-[1.2vw] uppercase text-white'>
                            {dan.frontPageHeading2 || 'People & LifeStyle'}
                        </h3>

                        <h3 className='text-[1.2vw] uppercase text-white'>
                            {dan.frontPageHeading3 || 'Photographer & Director'}
                        </h3>

                        <h3 className='text-[1.2vw] uppercase text-white'>
                            {dan.frontPageHeading4 || 'New Zealand'}
                        </h3>
                    </div>
                </div>
            </div>

            {/* Section 2 */}
            <div className='w-full bg-white pb-[10vmax]'>

                <div className='mt-[10vw] w-full pl-[8vmax] pb-[8vw] flex items-center justify-center'>

                    <div className='w-[25vmax] '>
                        <h3 className='text-[1.8vw] mb-[0.5vmax] font-[RemixaTest] mix-blend-exclusion font-[900] uppercase leading-[1em] text-white'>
                            {dan.section2Paragraph}
                        </h3>

                        <div className=' flex justify-end  w-[23vw] '>
                            <p className='font-[900] uppercase text-[1.4vw] text-[#A8A8A8] font-[RemixaTest]'>
                                - {dan.photographerName}

                            </p>
                        </div>


                    </div>


                </div>

                <div className=' flex flex-row justify-between gap-x-[2vw] px-[2vw] pt-[2vw] w-full'>
                    <div className='h-[40vmax] w-[23vmax] '>
                        <div>
                            <img className='h-[30vmax] object-cover' src={dan.section2Images.sourceUrl} alt="" />
                        </div>

                        <div className='flex items-center pt-[4vmax] justify-between'>
                            <div className='flex gap-[1vmax]'>
                                <h2 className='font-[mo4] font-[900] uppercase text-[2.1vw]'>{dan.section2Heading1}</h2>
                                {/* <p>{dan.section2SubHeading}</p> */}
                                <p className='font-[mo4] text-[1.3vw] uppercase font-[900]'>(34)</p>
                            </div>


                            <FiArrowUpRight className='text-[2.5vmax]' />

                        </div>
                    </div>
                    <div className='h-[40vmax] w-[23vmax]'>
                        <div>
                            <img className='h-[30vmax] object-cover' src={dan.section2Image2.sourceUrl} alt="" />
                        </div>

                        <div className='flex items-center pt-[4vmax] justify-between'>
                            <div className='flex w-[13vmax] gap-[1vmax]'>
                                <div >
                                    <h2 className='font-[mo4] leading-[2.5vw] font-[900] uppercase text-[2.1vw]'>{dan.section2Heading2}</h2>

                                </div>
                                {/* <p>{dan.section2SubHeading}</p> */}
                                <p className='font-[mo4] text-[1.3vw] uppercase font-[900]'>(34)</p>
                            </div>


                            <FiArrowUpRight className='text-[2.5vmax]' />

                        </div>
                    </div>
                    <div className='h-[40vmax] w-[23vmax]'>
                        <div>
                            <img className='h-[30vmax] object-cover' src={dan.section2Image3.sourceUrl} alt="" />
                        </div>

                        <div className='flex items-center pt-[4vmax] justify-between'>
                            <div className='flex gap-[1vmax]'>
                                <h2 className='font-[mo4] font-[900] uppercase text-[2.1vw]'>{dan.section2Heading3}</h2>
                                {/* <p>{dan.section2SubHeading}</p> */}
                                <p className='font-[mo4] text-[1.3vw] uppercase font-[900]'>(34)</p>
                            </div>


                            <FiArrowUpRight className='text-[2.5vmax]' />

                        </div>
                    </div>

                    <div className='h-[40vmax] w-[23vmax]'>
                        <div>
                            <img className='h-[30vmax] object-cover' src={dan.section2Image4.sourceUrl} alt="" />
                        </div>

                        <div className='flex items-center pt-[4vmax] justify-between'>
                            <div className='flex gap-[1vmax]'>
                                <h2 className='font-[mo4] font-[900] uppercase  text-[2.1vw]'>{dan.section2Heading4}</h2>
                                {/* <p>{dan.section2SubHeading}</p> */}
                                <p className='font-[mo4] text-[1.3vw] uppercase font-[900]'>(34)</p>
                            </div>


                            <FiArrowUpRight className='text-[2.5vmax]' />

                        </div>
                    </div>



                </div>

                <div className='w-full h-[10vmax] flex justify-end px-[2vw] mt-[5vw] '>
                    <div className=' w-[15vmax] border-[1px] h-[4vmax] flex items-center justify-center'>
                        <p className='text-[1.1vw] font-[600] uppercase font-[FormaDJRBanner]'>{dan.section2Button}</p>
                    </div>

                </div>



                <div className='w-full   mt-[10vw] '>
                    <div className='w-[40vmax] ml-[22vw] '>
                        <p className='font-[600] uppercase mb-[1.2vmax] text-[1.3vw] text-[#D1D1D1] mix-blend-exclusion font-[RemixaTest]'>NZ BEST TALENT</p>

                        <h1 className='text-[4.5vw] mt-[1.2vmax] mb-[1vmax] font-[RemixaTest] uppercase text-black leading-[1] font-[900] '>KNOW THE PHOTOGRAPHER</h1>

                        <p className='font-[mo4] mb-[1.2vmax] text-[1.6vw] font-[400] leading-[1.1em]  tracking-[-0.03px]  '>
                            "I love the fact that we live in a country that offers us such an amazing outdoor lifestyle and I love working on projects that get me amongst it."
                        </p>

                        <p className='font-[600]  uppercase text-[1.1vw] mix-blend-exclusion text-[#A8A8A8] font-[RemixaTest]'>
                            - {dan.photographerName}

                        </p>
                    </div>


                </div>


                <div className='w-full flex gap-[10vw] justify-between flex-row  px-[5vw] py-[3vw] mt-[10vmax]'>
                    <div className='flex flex-row gap-[5vw]'>
                        <div className='w-[18vw] h-[45vh] bg-green-300'>
                            <img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1727942416727-9f16462ef11b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vZGVsJTIwbWVuc3xlbnwwfDF8MHx8fDA%3D" alt="" />

                        </div>


                        <div className='w-[37vw] h-[88vh] bg-blue-300'>
                            <img className='w-full h-full object-cover' src="https://images.unsplash.com/photo-1680614121680-b9a187c48832?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE0fHxtb2RlbCUyMG1lbnN8ZW58MHwxfDB8fHww" alt="" />
                        </div>
                    </div>




                    <div className='w-[25vw] '>
                        <p className='font-[mo4] text-[1vw] font-[400] leading-[1.1em] text-[#575757]'>
                            Daniel Max embodies the quintessence of a storyteller with a portfolio that spans photography, directing and cinematography. Always striving to transform the ordinary into the extraordinary maintaining an eye for the real and a curiosity for a story untold. His craft goes beyond capture; his mission is uncovering the soul of every story. He has an ability for creating an immediate rapport with his subjects, from big celebrities to young children and everyday unsung heroes. His deft hand ensures their stories are not just heard but felt. <br />
                            <br />

                            Known in the industry as Maxy, he melds technical prowess with a remarkable ability to weave emotionally resonant narratives. His hands-on approach ensures not just ideas, but results. Maxy's journey in visual storytelling began with stills photography, through which he developed an eye for capturing the inherent beauty in both people and landscapes. He regards the human experience as deeply connected to the environment, a perspective that informs much of his work.
                            <br />
                            <br />
                            With more than fifteen years working in the advertising industry Maxy’s portfolio is as diverse as it is impactful. His expertise in understanding a creative idea, coupled with his love of working with people within the landscape, makes his work resonate on a universal level and has seen him collaborate with global Advertising Agencies and internationally acclaimed brands alike.

                            <br />

                            Hailing from the rugged landscapes of New Zealand, Maxy is not afraid of adventure and in fact actively seeks out the unknown and the untold.
                        </p>
                    </div>

                </div>



                <div className='w-full flex flex-col items-center  mt-[10vw] '>
                    <div className='w-[40vmax] ml-[24vw] '>
                        <p className='font-[600] uppercase mb-[1.2vmax] text-[1.3vw] text-[#D1D1D1]  font-[RemixaTest]'>NZ BEST TALENT</p>

                        <h1 className='text-[4.5vw] mt-[1.2vmax] mb-[1vmax] font-[RemixaTest] uppercase text-black leading-[1] font-[900] '>WORKED <br /> WITH THE BEST</h1>



                        <p className='font-[600]  uppercase text-[1.1vw]  text-[#A8A8A8] font-[RemixaTest]'>
                            - {dan.photographerName}

                        </p>
                    </div>

                    <div className='w-[80vw] mt-[2vw] h-[20vh] '>
                        <img src="/table.png" alt="" />
                    </div>


                </div>



                <div className='w-full   mt-[20vw] '>
                    <div className='w-[50vmax]  ml-[22vw] '>
                        <p className='font-[600] uppercase mb-[1.2vmax] text-[1.3vw] text-[#D1D1D1] mix-blend-exclusion font-[RemixaTest]'>WHAT CLIENT SAY</p>

                        <h1 className='text-[4.5vw] mt-[2vmax] mb-[1vmax] font-[RemixaTest] uppercase text-black leading-[1] font-[900] '>TESTIMONIALS</h1>

                        <img className='h-[3vmax] mt-[3vmax]' src="/49-1.png" alt="49 images" />
                        <h6 className='font-[mo4] mb-[1.2vmax] mt-[1.5vmax] text-[1.6vw] font-[400] leading-[1.1em]  tracking-[-0.03px]  '>
                            Maxy is a people guy. Put him with a CEO of a large corporate or the farm hand from Waikikamukau and you’ll get the same great result. His effortless technical ability and eye for a beautiful frame make capturing the authentic spirit of the people and places he visits seem easy. I’ve shot with Maxy across the world and under some of the most incredibly challenging situations, he has always found solves and the results have always been beyond expectations.                        </h6>


                        <div className='mt-[3vw]'>

                            <p className='font-[600]  uppercase text-[1.1vw] mix-blend-exclusion text-[#A8A8A8] font-[RemixaTest]'>
                                - Mick stalker
                            </p>
                            <h6 className='font-[mo4] text-black text-[0.9vw] font-[500] uppercase leading-[1.2em]'>
                                SENIOR CREATIVE DIRECTOR
                            </h6>
                        </div>

                    </div>


                </div>







            </div>

            {/* Section 3 */}
            <div className='w-full h-[70vh] relative bg-blue-300 flex items-start pt-[5vmax]'>

                <Marquee className='font-[RemixaTest]  w-full font-[900] text-[4vmax]'>REQUEST PORTFOLIO</Marquee>
                <Marquee className='font-[RemixaTest] w-full font-[900] text-[4vmax]'>REQUEST PORTFOLIO</Marquee>

                <img className='w-full h-full object-cover absolute top-0' src="https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />


            </div>


            <div className='w-full h-[90vh] bg-red-300 flex items-center justify-center'>


            </div>
        </div>
    );
};

export default DanMaxPage;
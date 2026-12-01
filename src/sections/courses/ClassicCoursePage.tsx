import React from "react";
import { RichText } from "@graphcms/rich-text-react-renderer";
import {
  ClockIcon,
  AcademicCapIcon,
  CurrencyRupeeIcon,
  PhoneIcon,
} from "@heroicons/react/solid";
import Link from "next/link";
import Image from "next/image";
import { courses } from "components/header/popover";
import { usePathname } from "next/navigation";
import Form from "components/Form";
import Cta from "sections/gg-care/cta";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";
import LiteYouTubeEmbed from "react-lite-youtube-embed";
import { YouTubeIcon } from "lib/svg";
import YouTubeVideoCarousel from "components/courses/YouTubeVideoCarousel";
import { CALL_US_HREF, YOUTUBE_HREF } from "lib/contact";

const RICH_TEXT_RENDERERS = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-extrabold text-brandDark my-4">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-brandDark my-3">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-bold text-brandDark my-2">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-base text-gray-700 my-2 leading-relaxed">{children}</p>
  ),
  ul: ({ children }) => <ul className="list-disc pl-6 my-3">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-6 my-3">{children}</ol>,
  li: ({ children }) => <li className="mb-1">{children}</li>,
};

// Only the description styles its links; the objective keeps default links.
const DESCRIPTION_RENDERERS = {
  ...RICH_TEXT_RENDERERS,
  a: ({ children, ...props }) => (
    <a className="text-brandBlue underline" {...props}>
      {children}
    </a>
  ),
};

const BUTTON_CLASS =
  "w-full flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brandBlue hover:bg-brandBlueDark3";

/** Every course from the header menu, once each (some sit in two groups). */
const COURSE_LINKS = Array.from(
  new Map(
    Object.values(courses)
      .flat()
      .map((link) => [link.href, link]),
  ).values(),
);

/**
 * The course page as it was before the redesign, rendered from the original
 * `Course` model. `pages/courses/[slug].tsx` picks this or the new design.
 */
const ClassicCoursePage = ({ course }) => {
  const courseSlug = usePathname();

  return (
    <div>
      <div className="py-16 overflow-hidden mx-auto">
        <div className="max-w-7xl mx-auto px-3 space-y-8 sm:px-6 lg:px-11">
          <div className="mx-auto">
            <h2 className="text-base text-brandBlue font-semibold tracking-wide uppercase">
              Courses
            </h2>
            <h1 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-brandDark sm:text-4xl font-heading">
              {course?.title}
            </h1>
          </div>
          {course?.courseImage?.url && (
            <div className="flex justify-center">
              <Image
                src={course.courseImage.url}
                alt={course?.title}
                className="w-screen"
                width={800}
                height={500}
                sizes="(max-width: 640px) 90vw, 100vw"
                priority={true}
              />
            </div>
          )}

          <div className="relative z-10 text-base mx-auto lg:max-w-6xl lg:mx-0">
            {course?.objective?.raw?.children && (
              <RichText
                content={course?.objective?.raw}
                renderers={RICH_TEXT_RENDERERS}
              />
            )}
          </div>
          <div className="mt-10 flex text-base max-w-prose mx-auto lg:max-w-none space-x-3">
            <div className="rounded-md shadow">
              <Link
                href={`/contact?pageVisit=${courseSlug}`}
                className={BUTTON_CLASS}
              >
                Contact Us
              </Link>
            </div>
            <div className="rounded-md shadow flex justify-center">
              <a href={CALL_US_HREF} className={BUTTON_CLASS}>
                <PhoneIcon className="w-5 h-5 mr-2" /> Call Us
              </a>
            </div>
            {!course?.videoId && (
              <div className="rounded-md shadow flex justify-center">
                <a
                  href={YOUTUBE_HREF}
                  className={BUTTON_CLASS}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YouTubeIcon className="w-6 h-6 mr-2" /> Videos
                </a>
              </div>
            )}
          </div>
          <div className="lg:grid lg:grid-cols-2 lg:gap-10 lg:items-start">
            <div className="relative z-10">
              {course?.videoId && (
                <LiteYouTubeEmbed
                  id={course.videoId}
                  title={course?.title}
                  poster="maxresdefault"
                  thumbnail={""}
                  params="fs=1&modestbranding=1&rel=0"
                />
              )}
              <div className="text-brandDark mx-auto lg:max-w-none">
                {course?.description?.raw?.children ? (
                  <RichText
                    content={course?.description?.raw}
                    renderers={DESCRIPTION_RENDERERS}
                  />
                ) : (
                  <p>Description not available</p>
                )}
              </div>
            </div>
            <div className="mt-12 relative isolate text-base max-w-prose mx-auto lg:mt-0 lg:max-w-none">
              {courseSlug ===
                "/courses/comprehensive-andrology-training-program" && (
                  <div className="relative z-10">
                    <LiteYouTubeEmbed
                      id={"sDiR0gx3nfs"}
                      title={"Comprehensive Course in Andrology — short video"}
                      poster="maxresdefault"
                      thumbnail={""}
                      params="fs=1&modestbranding=1&rel=0"
                    />
                  </div>
                )}
              <svg
                className="pointer-events-none absolute top-0 right-0 z-0 -mt-20 -mr-20 lg:top-auto lg:right-auto lg:bottom-1/2 lg:left-1/2 lg:mt-0 lg:mr-0 xl:top-0 xl:right-0 xl:-mt-20 xl:-mr-20"
                width={404}
                height={384}
                fill="none"
                viewBox="0 0 404 384"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="bedc54bc-7371-44a2-a2bc-dc68d819ae60"
                    x={0}
                    y={0}
                    width={20}
                    height={20}
                    patternUnits="userSpaceOnUse"
                  >
                    <rect
                      x={0}
                      y={0}
                      width={4}
                      height={4}
                      className="text-gray-200"
                      fill="currentColor"
                    />
                  </pattern>
                </defs>
                <rect
                  width={404}
                  height={384}
                  fill="url(#bedc54bc-7371-44a2-a2bc-dc68d819ae60)"
                />
              </svg>

              <blockquote className="relative bg-white rounded-lg shadow-lg mb-10">
                <div className="rounded-t-lg py-2 sm:px-4 sm:pt-4 sm:pb-8">
                  <div className="overflow-x-auto ">
                    <table className="w-full table-auto">
                      <tbody className="divide-y divide-pink-100 text-lg font-medium dark:divide-gray-500">
                        {course?.numberOfBatchesPerYear && (
                          <tr className="flex">
                            <td className="whitespace-nowrap p-2">
                              <div className="flex items-center justify-center font-medium text-gray-800">
                                <div className=" w-[300px] md:w-fit overflow-hidden text-wrap  text-gray-700 flex gap-x-3 items-start">
                                  <Image
                                    src="https://ap-south-1.graphassets.com/AEQ42Ga7sTjWPxPil2Xudz/cmsegtq2x01o206pr08oi9nuj"
                                    alt="Number_of_Student_Intake_Per_Batch_icon"
                                    width={100}
                                    height={100}
                                    className="h-8 w-8 object-cover"
                                    loading="lazy"
                                  />
                                  Number of Student Intake Per Batch:
                                </div>
                              </div>
                            </td>

                            <td className=" p-2 px-0">
                              <div className="text-left font-medium text-gg-500 dark:text-gg-400">
                                {course?.numberOfStudentIntakePerBatch}
                              </div>
                            </td>
                          </tr>
                        )}
                        {course?.numberOfStudentIntakePerBatch && (
                          <tr className="flex">
                            <td className="whitespace-nowrap p-2">
                              <div className="font-medium text-gray-800">
                                <div className="flex items-center justify-center font-medium text-gray-800">
                                  <div className="h-10  text-gray-700 flex gap-x-3 items-start">
                                    <Image
                                      src={
                                        "https://ap-south-1.graphassets.com/AEQ42Ga7sTjWPxPil2Xudz/cmsegtq3m01o606prdzzf48ee"
                                      }
                                      alt={"Number_of_Batches_Per_Year_icon"}
                                      width={100}
                                      height={100}
                                      className="h-8 w-8 object-cover"
                                      loading="lazy"
                                    />
                                    Number of Batches Per Year:
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className=" p-2 px-0">
                              <div className="text-left font-medium text-gg-500 dark:text-gg-400">
                                {course?.numberOfBatchesPerYear}
                              </div>
                            </td>
                          </tr>
                        )}
                        {course?.qualification && (
                          <tr className="flex">
                            <td className="whitespace-nowrap p-2">
                              <div className="font-medium text-gray-800">
                                <div className="flex items-center justify-center font-medium text-gray-800">
                                  <div className="h-10  text-gray-700  flex gap-x-3 items-start">
                                    <AcademicCapIcon className="w-8 h-8 inline-block text-brandBlue" />
                                    Qualification:
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className=" p-2 px-0">
                              <div className="text-left font-medium text-gg-500 dark:text-gg-400">
                                {course?.qualification}
                              </div>
                            </td>
                          </tr>
                        )}
                        {course?.duration && (
                          <tr className="flex">
                            <td className="whitespace-nowrap p-2">
                              <div className="font-medium">
                                <div className="flex items-center justify-center font-medium">
                                  <div className="h-10   text-gray-700 flex gap-x-3 items-start">
                                    <ClockIcon className="w-8 h-8 inline-block text-brandBlue" />
                                    Duration:
                                  </div>
                                </div>
                              </div>
                            </td>

                            <td className="p-2 px-0">
                              <div className="text-left font-medium text-gg-500 dark:text-gg-400">
                                {course?.duration}
                              </div>
                            </td>
                          </tr>
                        )}
                        {course?.fees && (
                          <tr className="flex">
                            <td className="whitespace-nowrap p-2">
                              <div className="flex items-center justify-center font-medium">
                                <div className="h-10  text-gray-700 flex gap-x-3 items-start">
                                  <CurrencyRupeeIcon className="w-8 h-8 inline-block text-brandBlue" />{" "}
                                  Fee:
                                </div>
                              </div>
                            </td>

                            <td className="p-2 px-0">
                              <div className="text-left font-medium text-gg-500 dark:text-gg-400">
                                {course?.fees}
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </blockquote>

              <blockquote className="relative bg-gray-200 rounded-lg shadow-lg mb-10">
                <div className="rounded-t-lg overflow-hidden w-full rounded-lg shadow-lg">
                  <Form refPath={courseSlug} />
                </div>
              </blockquote>

              {course?.youtubeVideos && course.youtubeVideos.length > 0 && (
                <YouTubeVideoCarousel 
                  videos={course.youtubeVideos} 
                  title="Testimonial Videos"
                />
              )}

              <blockquote className="relative bg-white rounded-lg shadow-lg mb-10">
                <div className="rounded-t-lg py-2 sm:px-4 sm:pt-4 bg-brandBlue">
                  <div className=" text-base text-white font-bold tracking-wide text-center">
                    Training Courses and Programs
                  </div>
                </div>
                <div className="py-2">
                  {COURSE_LINKS.map((link, index) => (
                    <div
                      className={`group hover:bg-gray-200 hover:text-brandBlue rounded-md px-4 py-1 ${
                        courseSlug === link.href &&
                        "bg-brandBlue font-semibold text-white"
                      }`}
                      key={link.href}
                    >
                      <Link href={link.href}>
                        {index + 1}. {link.name}
                      </Link>
                    </div>
                  ))}
                </div>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
      <Cta />
    </div>
  );
};

export default ClassicCoursePage;

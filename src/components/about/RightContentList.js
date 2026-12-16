import React from 'react'
import { IoIosArrowDroprightCircle } from 'react-icons/io'

function RightContentList({
    listHeading="No Heading",
    listParagraph="No Paragraph given"

}) {
  return (
    <li>
        <div className="flex items-center sm:gap-4">
            <div className="">
                <IoIosArrowDroprightCircle className="text-primary text-6xl max-sm:hidden" />
            </div>
            <div className="w-full sm:w-9/12">
                <h1 className="font-heading text-primary text-2xl font-bold mb-2">
                    { listHeading }
                </h1>
                <p className='font-para'>
                    { listParagraph }
                </p>
            </div>
        </div>
    </li>
  )
}

export default RightContentList;
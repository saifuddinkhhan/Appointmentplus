// import React from 'react'
// import { useContext } from 'react'
// import { AppContext } from '../context/AppContext'

// const MyAppointments = () => {
//   const {doctors} = useContext(AppContext)
//   return (
//     <div>
//        <p className='pb-3 mt-12 font-medium tet-zinc-700 border-b'>My Appointments</p>
//       <div>
//         {doctors.slice(0,2).map((item,index)=>(
//           <div className='grid grid-cols-[1fr_2fr] gap-4 sm-flex sm:gap-6 py-2 broder-b' key={index}>
//             <div>
//               <img className='w-32 bg-indigo-50' src={item.image} alt=""/>
//               </div>
//               <div>
//                 <p>{item.name}</p>
//                 <p>{item.speciality}</p>
//                 <p>Address:</p>
//                 <p>{item.address.line1}</p>
//                 <p>{item.address.line2}</p>
//                 <p><span>Date & Time:</span>25,July,2025 | 8:30 PM</p>
//                 </div>
//                 <div></div>
//                 <div>
//                   <button>Pay Online</button>
//                   <button>Cancel Appointment</button>
//                 </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default MyAppointments

import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {
  const { doctors } = useContext(AppContext)

  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
        My Appointments
      </p>
      <div>
        {doctors.slice(0, 4).map((item, index) => (
          <div
            className="grid grid-cols-[1fr_2fr_1fr] gap-4 sm:gap-6 py-4 border-b"
            key={index}
          >
            {/* Doctor Image */}
            <div>
              <img
                className="w-32 h-32 object-cover rounded-lg bg-indigo-50"
                src={item.image}
                alt={item.name}
              />
            </div>

            {/* Doctor Details */}
            <div>
              <p className="font-semibold text-lg">{item.name}</p>
              <p className="text-sm text-gray-600">{item.speciality}</p>
              <p className="mt-2 font-medium">Address:</p>
              <p className="text-sm">{item.address.line1}</p>
              <p className="text-sm">{item.address.line2}</p>
              <p className="mt-2 text-sm">
                <span className="font-medium">Date & Time:</span> 25 July, 2025 | 8:30 PM
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2">
              <button className="px-4 py-2 text-sm rounded-lg bg-[#5f6fff] text-white hover:bg-indigo-700 transition cursor-pointer">
                Pay Online
              </button>
              <button className="px-4 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition cursor-pointer">
                Cancel Appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments

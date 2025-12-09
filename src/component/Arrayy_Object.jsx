

const Arrayy_Object = () => {

    const Profile_Making  = [
  {
    profileimg: "./vasee.jpeg",
    profileinformation: {
      userName: "vaseekaran",
      age: 23,
      mobile: 9361719230,
      gender: "male",
      dob: "16/05/2002",
      country: "India",
      state: "Tamilnadu",
      city: "chennai"
    },
    education: {
      degree: "bsc(cs)",
      insititude: "kamarajar university "
    },
    professionalDetails: {
      roll: "web developer",
      company: "zoho"
    },
    Skills: {
      frontent: {
        html: "html",
        css: "css",
        js: "js",
        twcss: "twcss",
        backend: {
          react: "react",
          node: "node",
          expressjs: "expressjs",
          mongodb: "mongodb"
        }
      }
    }
  }
];





    return (
        <>
            {Profile_Making.map((e, i) => (
                <div class="profile-card max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6 flex gap-6 items-start mt-20">
                    <div class="w-28 h-28 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">

                        <img class="w-full h-full object-cover" src={e.profileimg} alt="profile image" />
                    </div>


                    <div class="flex-1">
                        {/* <!-- Basic info --> */}
                        <header class="mb-3" key={i}>
                            <h2 class="username text-2xl font-semibold">{e.profileinformation.userName}</h2>
                            <p class="text-sm text-gray-500">Age: <span class="age">{e.profileinformation.age}</span> • Gender: <span class="gender">{e.profileinformation.gender}</span></p>
                            <p class="text-sm text-gray-500">DOB: <span class="dob">{e.profileinformation.dob}</span></p>
                            <p class="text-sm text-gray-500">Mobile: <span class="mobile">{e.profileinformation.mobile}</span></p>
                            <p class="text-sm text-gray-500">Location: <span class="city">{e.profileinformation.city}</span>, <span class="state">{e.profileinformation.state}</span>, <span class="country">{e.profileinformation.country}</span></p>
                        </header>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* <!-- Education --> */}
                            <section class="education bg-emerald-50 p-3 rounded-lg">
                                <h3 class="text-sm font-medium">Education</h3>
                                <p class="text-sm"><span class="degree">{e.education.degree}</span></p>
                                <p class="text-sm text-gray-600"><span class="insititude">{e.education.insititude}</span></p>
                            </section>

                            {/* <!-- Professional --> */}
                            <section class="professional bg-sky-50 p-3 rounded-lg">
                                <h3 class="text-sm font-medium">Professional</h3>
                                <p class="text-sm">Role: <span class="roll">{e.professionalDetails.roll}</span></p>
                                <p class="text-sm text-gray-600">Company: <span class="company">{e.professionalDetails.company}</span></p>
                            </section>
                        </div>

                        {/* <!-- Skills --> */}
                        <section class="skills mt-4 p-3 bg-gray-50 rounded-lg">
                            <h3 class="text-sm font-medium mb-2">Skills</h3>

                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* <!-- Frontend --> */}
                                <div class="frontend">
                                    <h4 class="text-xs font-semibold">Frontend</h4>
                                    <ul class="text-sm list-disc list-inside">
                                        <li class="html">{e.Skills.frontent.html}</li>
                                        <li class="css">{e.Skills.frontent.css}</li>
                                        <li class="js">{e.Skills.frontent.js}</li>
                                        <li class="twcss">{e.Skills.frontent.twcss}</li>
                                    </ul>
                                </div>

                                {/* <!-- Backend --> */}
                                <div class="backend">
                                    <h4 class="text-xs font-semibold">Backend / Fullstack</h4>
                                    <ul class="text-sm list-disc list-inside">
                                        <li class="react">{e.Skills.frontent.backend.react}</li>
                                        <li class="node">{e.Skills.frontent.backend.node}</li>
                                        <li class="expressjs">{e.Skills.frontent.backend.expressjs}</li>
                                        <li class="mongodb">{e.Skills.frontent.backend.mongodb}</li>
                                    </ul>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

            ))}








        </>
    )
}

export default Arrayy_Object
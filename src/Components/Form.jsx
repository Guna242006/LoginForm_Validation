import { useState } from "react";

const Form = () => {
  const initialValue = {
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
  };
  const [inputdata, setInputdata] = useState(initialValue);
  const [error, setError] = useState({});

  const handledata = (e) => {
    setInputdata({
      ...inputdata,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!inputdata.name.trim()) {
      newErrors.name = "Name is required!";
    }

    if (!inputdata.email.trim() || !inputdata.email.includes("@")) {
      newErrors.email = "Valid email is required!";
    }

    if (inputdata.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters!";
    }

    if (inputdata.password !== inputdata.confirmpassword) {
      newErrors.confirmpassword = "Passwords do not match!";
    }

    return newErrors;
  };

  const SubmitEvent = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // console.log("form submitted");
      alert("Login Details Submitted");
      setInputdata(initialValue);
    }
  };

  return (
    <div className="max-w-full bg-gray-800 h-screen">
      <div className="flex justify-center py-18">
        <form
          onSubmit={SubmitEvent}
          className="w-[80%] md:w-[30%] bg-white shadow-lg p-7 grid gap-5 rounded-lg"
        >
          <div>
            <label className="font-[poppins]" htmlFor="Name">
              Name:
            </label>
            <input
              name="name"
              value={inputdata.name}
              onChange={handledata}
              className="border-2 border-gray-300 w-full h-9 rounded-sm outline-none p-2"
              type="text"
              placeholder="Username"
            />
            {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
          </div>

          <div>
            <label className="font-[poppins]" htmlFor="Email">
              Email:
            </label>
            <input
              name="email"
              value={inputdata.email}
              onChange={handledata}
              className="border-2 border-gray-300 w-full h-9 rounded-sm outline-none p-2"
              type="email"
              placeholder="Email"
            />
            {error.email && (
              <p className="text-red-500 text-sm">{error.email}</p>
            )}
          </div>

          <div>
            <label className="font-[poppins]" htmlFor="Password">
              Password:
            </label>
            <input
              name="password"
              value={inputdata.password}
              onChange={handledata}
              className="border-2 border-gray-300 w-full h-9 rounded-sm outline-none p-2"
              type="password"
              placeholder="Password"
            />
            {error.password && (
              <p className="text-red-500 text-sm">{error.password}</p>
            )}
          </div>

          <div>
            <label className="font-[poppins]" htmlFor="ConfirmPassword">
              Confirm Password:
            </label>
            <input
              name="confirmpassword"
              value={inputdata.confirmpassword}
              onChange={handledata}
              className="border-2 border-gray-300 w-full h-9 rounded-sm outline-none p-2"
              type="password"
              placeholder="Confirm Password"
            />
            {error.confirmpassword && (
              <p className="text-red-500 text-sm">{error.confirmpassword}</p>
            )}
          </div>

          <button className="bg-blue-500 px-5 py-3 rounded-sm text-white text-xl font-[poppins]">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;

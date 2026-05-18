import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [task, setTask] = useState("");
  const [assignedTo, setAssignedTo] =
    useState("");

  const [tasks, setTasks] = useState([
    {
      text: "Design Frontend UI",
      assignedTo: "Akshay",
      completed: true,
      overdue: false,
    },

    {
      text: "Connect Backend APIs",
      assignedTo: "Developer",
      completed: false,
      overdue: false,
    },

    {
      text: "Deploy Website",
      assignedTo: "Admin",
      completed: false,
      overdue: true,
    },
  ]);

  const [role, setRole] = useState("admin");

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  const [isSignup, setIsSignup] =
    useState(false);

  const [projectName, setProjectName] =
    useState("Team Collaboration Dashboard");

  const [activeMenu, setActiveMenu] =
    useState("Dashboard");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/tasks"
      );

      if (
        response.data &&
        response.data.length > 0
      ) {
        setTasks(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/login",
        {
          email,
          password,
          role,
        }
      );

      alert(response.data.message);

      setIsLoggedIn(true);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSignup = () => {
    if (
      email === "" ||
      password === ""
    ) {
      alert("Please fill all fields");

      return;
    }

    alert("Signup Successful");

    setIsSignup(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleDeleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);
  };

  const handleAddTask = async () => {
    if (
      task === "" ||
      assignedTo === ""
    ) {
      alert("Please fill all fields");

      return;
    }

    const newTask = {
      text: task,
      assignedTo: assignedTo,
      completed: false,
      overdue: false,
    };

    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        newTask
      );

      setTasks([...tasks, newTask]);

      setTask("");

      setAssignedTo("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleCompleteTask = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  const handleOverdueTask = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].overdue =
      !updatedTasks[index].overdue;

    setTasks(updatedTasks);
  };

  const scrollToSection = (id, menu) => {
    document
      .getElementById(id)
      .scrollIntoView({
        behavior: "smooth",
      });

    setActiveMenu(menu);
  };

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) =>
      !task.completed && !task.overdue
  ).length;

  const overdueTasks = tasks.filter(
    (task) => task.overdue
  ).length;

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}

      <div className="w-64 bg-gray-900 text-white p-6 hidden md:block fixed h-screen">
        <h1 className="text-3xl font-bold mb-10">
          TaskFlow
        </h1>

        <ul className="space-y-4 text-lg">
          <li
            onClick={() =>
              scrollToSection(
                "dashboard",
                "Dashboard"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu ===
              "Dashboard"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Dashboard
          </li>

          <li
            onClick={() =>
              scrollToSection(
                "projects",
                "Projects"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu ===
              "Projects"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Projects
          </li>

          <li
            onClick={() =>
              scrollToSection(
                "tasks",
                "Tasks"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu === "Tasks"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Tasks
          </li>

          <li
            onClick={() =>
              scrollToSection(
                "team",
                "Team"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu === "Team"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Team
          </li>

          <li
            onClick={() =>
              scrollToSection(
                "analytics",
                "Analytics"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu ===
              "Analytics"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Analytics
          </li>

          <li
            onClick={() =>
              scrollToSection(
                "settings",
                "Settings"
              )
            }
            className={`cursor-pointer p-3 rounded-lg ${
              activeMenu ===
              "Settings"
                ? "bg-blue-600"
                : "hover:bg-gray-700"
            }`}
          >
            Settings
          </li>
        </ul>
      </div>

      {/* MAIN CONTENT */}

      <div className="flex-1 p-8 md:ml-64">
        {/* TOP NAVBAR */}

        <div
          id="dashboard"
          className="bg-white rounded-2xl shadow p-5 flex justify-between items-center mb-8"
        >
          <div>
            <h1 className="text-4xl font-bold text-blue-600">
              Team Task Manager
            </h1>

            <p className="text-gray-500 mt-1">
              Full Stack Project Management Dashboard
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold text-lg">
                Akshay Kumar
              </p>

              <p className="text-gray-500">
                Project Admin
              </p>
            </div>

            <div className="bg-blue-100 px-4 py-2 rounded-lg">
              <p className="font-semibold">
                {role.toUpperCase()}
              </p>
            </div>

            {isLoggedIn && (
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {/* DASHBOARD CARDS */}

        <div
          id="analytics"
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8"
        >
          <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold">
              Total Tasks
            </h2>

            <p className="text-4xl mt-3">
              {totalTasks}
            </p>
          </div>

          <div className="bg-green-500 text-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold">
              Completed
            </h2>

            <p className="text-4xl mt-3">
              {completedTasks}
            </p>
          </div>

          <div className="bg-yellow-500 text-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold">
              Pending
            </h2>

            <p className="text-4xl mt-3">
              {pendingTasks}
            </p>
          </div>

          <div className="bg-red-500 text-white p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-bold">
              Overdue
            </h2>

            <p className="text-4xl mt-3">
              {overdueTasks}
            </p>
          </div>
        </div>

        {/* PROJECTS */}

        <div
          id="projects"
          className="bg-white rounded-2xl shadow p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-4">
            Current Project
          </h2>

          <input
            type="text"
            placeholder="Enter project name"
            value={projectName}
            onChange={(e) =>
              setProjectName(
                e.target.value
              )
            }
            className="w-full p-4 border rounded-xl"
          />

          <p className="mt-4 text-lg text-gray-600">
            Active Project:
            <span className="font-bold ml-2">
              {projectName}
            </span>
          </p>
        </div>

        {/* LOGIN + TASK SECTION */}

        <div
          id="team"
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* LOGIN */}

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-6">
              {isSignup
                ? "Create Account"
                : "User Login"}
            </h2>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full p-4 border rounded-xl mb-4"
            />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full p-4 border rounded-xl mb-4"
            />

            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value)
              }
              className="w-full p-4 border rounded-xl mb-4"
            >
              <option value="admin">
                Admin
              </option>

              <option value="member">
                Member
              </option>
            </select>

            {!isLoggedIn ? (
              <>
                {!isSignup ? (
                  <>
                    <button
                      onClick={handleLogin}
                      className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700"
                    >
                      Login
                    </button>

                    <button
                      onClick={() =>
                        setIsSignup(true)
                      }
                      className="w-full bg-gray-700 text-white p-4 rounded-xl mt-4 hover:bg-gray-800"
                    >
                      Go To Signup
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={
                        handleSignup
                      }
                      className="w-full bg-green-600 text-white p-4 rounded-xl hover:bg-green-700"
                    >
                      Signup
                    </button>

                    <button
                      onClick={() =>
                        setIsSignup(false)
                      }
                      className="w-full bg-gray-700 text-white p-4 rounded-xl mt-4 hover:bg-gray-800"
                    >
                      Back To Login
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="bg-green-100 text-green-700 p-4 rounded-xl text-center font-semibold">
                Logged In Successfully
              </div>
            )}
          </div>

          {/* CREATE TASK */}

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-2xl font-bold mb-6">
              Create New Task
            </h2>

            <input
              type="text"
              placeholder="Enter task title"
              value={task}
              onChange={(e) =>
                setTask(e.target.value)
              }
              className="w-full p-4 border rounded-xl mb-4"
            />

            <input
              type="text"
              placeholder="Assign task to"
              value={assignedTo}
              onChange={(e) =>
                setAssignedTo(
                  e.target.value
                )
              }
              className="w-full p-4 border rounded-xl mb-4"
            />

            {role === "admin" && (
              <button
                onClick={handleAddTask}
                className="w-full bg-green-600 text-white p-4 rounded-xl hover:bg-green-700"
              >
                Add Task
              </button>
            )}
          </div>
        </div>

        {/* TASKS */}

        <div
          id="tasks"
          className="mt-10"
        >
          <h2 className="text-3xl font-bold mb-6">
            Task Management
          </h2>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">
                    {item.text}
                  </h3>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      item.completed
                        ? "bg-green-100 text-green-700"
                        : item.overdue
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.completed
                      ? "Completed"
                      : item.overdue
                      ? "Overdue"
                      : "Pending"}
                  </span>
                </div>

                <p className="text-gray-600 mb-5">
                  Assigned To:
                  <span className="font-bold ml-2">
                    {item.assignedTo}
                  </span>
                </p>

                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() =>
                      handleCompleteTask(
                        index
                      )
                    }
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                  >
                    Complete
                  </button>

                  <button
                    onClick={() =>
                      handleOverdueTask(
                        index
                      )
                    }
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg"
                  >
                    Overdue
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteTask(index)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}

        <div
          id="settings"
          className="mt-16 text-center text-gray-500 pb-10"
        >
          © 2026 Akshay Kumar | Built with React.js, Node.js, Express.js and Tailwind CSS
        </div>
      </div>
    </div>
  );
}

export default App;
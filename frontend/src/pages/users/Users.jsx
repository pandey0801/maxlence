// import { useEffect, useState } from "react";

// import DashboardLayout from "../../layouts/DashboardLayout";
// import UserTable from "../../components/UserTable";
// import { getUsers } from "../../services/user.service";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [page] = useState(1);
//   const [limit] = useState(10);
//   const [search] = useState("");

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await getUsers(page, limit, search);
//       setUsers(response.data.users);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, [page, search]);

//   return (
//     <DashboardLayout>
//       <h1 className="mb-6 text-3xl font-bold">Users</h1>

//       {loading ? <h2>Loading...</h2> : <UserTable users={users} />}
//     </DashboardLayout>
//   );
// };

// export default Users;

import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import UserTable from "../../components/UserTable";

import SearchBar from "../../components/SearchBar";

import Pagination from "../../components/Pagination";

import { getUsers } from "../../services/user.service";

const Users = () => {

  const [users, setUsers] = useState([]);

  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {

    fetchUsers();

  }, [page, search]);

  const fetchUsers = async () => {

    const res = await getUsers(page, 10, search);

    setUsers(res.data.users);

    setTotalPages(res.data.totalPages);

  };

  return (

    <DashboardLayout>

      <div className="mb-6 flex items-center justify-between">

        <h1 className="text-3xl font-bold">

          Users

        </h1>

        <SearchBar

          value={search}

          onChange={setSearch}

        />

      </div>

      <UserTable

        users={users}

      />

      <Pagination

        currentPage={page}

        totalPages={totalPages}

        onPageChange={setPage}

      />

    </DashboardLayout>

  );

};

export default Users;
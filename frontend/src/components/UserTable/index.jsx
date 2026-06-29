const UserTable = ({ users }) => {

  return (

    <table className="w-full overflow-hidden rounded-lg bg-white shadow">

      <thead className="bg-gray-100">

        <tr>

          <th className="p-3">ID</th>

          <th>Name</th>

          <th>Email</th>

          <th>Role</th>

        </tr>

      </thead>

      <tbody>

        {

          users.map(user => (

            <tr

              key={user.id}

              className="border-b"

            >

              <td className="p-3">

                {user.id}

              </td>

              <td>

                {user.name}

              </td>

              <td>

                {user.email}

              </td>

              <td>

                {user.role}

              </td>

            </tr>

          ))

        }

      </tbody>

    </table>

  );

};

export default UserTable;
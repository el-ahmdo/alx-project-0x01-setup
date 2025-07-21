import UserCard from "@/components/common/UserCard";
import { UserProps } from "@/interfaces";

import UserModal from "@/components/common/UserModal";
import { UserData } from "@/interfaces";

const Users = ({ users }: { users: UserProps[] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [users, setUsers] = useState<UserData[]>([]); // Assuming you're keeping state here

  const handleAddUser = (newUser: UserData) => {
    setUsers((prev) => [newUser, ...prev]);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {users.map((user) => (
        <UserCard key={user.id} {...user} />
      ))}
      <div className="flex justify-end mb-4">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          onClick={() => setIsModalOpen(true)}>
          Add User
        </button>
      </div>
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddUser={handleAddUser}
      />
    </div>
  );
};

export const getStaticProps = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users: UserProps[] = await res.json();

  return {
    props: {
      users,
    },
  };
};

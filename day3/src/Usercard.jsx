export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <h3>User Name: {user.Name}</h3>
      <p>Country: {user.Country}</p>
      <p>Role: {user.Role}</p>
      <>{user.photo}</>
    </div>
  );
}

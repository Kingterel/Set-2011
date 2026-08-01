import { useState, useEffect } from "react";

const BirthdayCard = () => {
    const [birthdayMembers, setBirthdayMembers] = useState([]);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/members");
                const members = await response.json();

                // Get today's date in MM-DD format
                const today = new Date().toISOString().slice(5, 10);

                // Filter members whose birthday matches today
                const todayBirthdays = members.filter(member =>
                    member.dob && new Date(member.dob).toISOString().slice(5, 10) === today
                );

                setBirthdayMembers(todayBirthdays);
            } catch (error) {
                console.error("Error fetching members:", error);
            }
        };

        fetchMembers();
    }, []);

    return (
        <div className="bg-pink-500 text-white p-6 rounded-xl shadow-lg text-center">
            <h2 className="text-2xl font-bold">🎂 Today's Birthdays</h2>
            {birthdayMembers.length > 0 ? (
                birthdayMembers.map((member) => (
                    <div key={member._id} className="mt-4">
                        <img
                            src={member.photo ? `http://localhost:5000/uploads/${member.photo}` : "/default-avatar.png"}
                            alt={member.fullName}
                            className="w-16 h-16 rounded-full mx-auto border-2 border-white"
                        />
                        <h3 className="text-lg font-semibold mt-2">{member.fullName}</h3>
                        <p className="text-sm">🎉 Happy Birthday!</p>
                    </div>
                ))
            ) : (
                <p className="text-sm mt-4">No birthdays today.</p>
            )}
        </div>
    );
};

export default BirthdayCard;

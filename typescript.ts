interface User {
	id: number;
	name: string;
	email: string;
	company: {
		name: string;
	};
}

async function main(): Promise<void> {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");

	if (!response.ok) {
		throw new Error(`Request failed: ${response.status} ${response.statusText}`);
	}

	const users: User[] = await response.json();
	const groupUsers = users.filter((user) => user.company.name.includes("Group"));

	console.log(`Fetched ${users.length} users.`);
	console.log(`Users at companies containing "Group": ${groupUsers.length}`);

	for (const user of groupUsers) {
		console.log(`- ${user.name} (${user.email}) - ${user.company.name}`);
	}
}

void main().catch((error: unknown) => {
	console.error("Failed to fetch users:", error);
	throw error;
});

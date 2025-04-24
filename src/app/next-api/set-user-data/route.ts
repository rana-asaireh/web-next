import {NextRequest, NextResponse} from 'next/server';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {cookies} from 'next/headers';

export async function POST(request: NextRequest): Promise<NextResponse> {
	let currentUser: IUserLoginData | null = null;

	try {
		const data = await request.json();
		currentUser = data.currentUser;
	} catch (error) {
		return NextResponse.json(
			{message: (error as Error).message},
			{status: 400}
		);
	}

	if (!currentUser) {
		return NextResponse.json(
			{message: 'Current user data is required'},
			{status: 400}
		);
	}

	(await cookies()).set('CURRENT_USER', JSON.stringify(currentUser), {
		httpOnly: true,
		secure: true
	});

	return NextResponse.json(
		{message: 'Cookie set successfully', currentUser: currentUser},
		{status: 200}
	);
}

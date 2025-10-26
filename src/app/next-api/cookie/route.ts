import {NextRequest, NextResponse} from 'next/server';
import {cookies} from 'next/headers';

export async function GET(request: NextRequest): Promise<NextResponse> {
	const cookieName = request.nextUrl.searchParams.get('cookieName');
	if (cookieName) {
		const cookieValue = (await cookies()).get(cookieName)?.value;

		return NextResponse.json(
			{
				hasCookie: !!cookieValue,
				data: cookieValue ? JSON.parse(cookieValue) : null
			},
			{status: 200}
		);
	}

	return NextResponse.json(
		{message: 'Cookie name is missing'},
		{status: 400}
	);
}

export async function DELETE(request: NextRequest): Promise<NextResponse> {
	const cookieName = request.nextUrl.searchParams.get('cookieName');
	if (cookieName) {
		(await cookies()).delete(cookieName);

		return NextResponse.json(
			{message: 'Cookie removed successfully'},
			{status: 200}
		);
	}

	return NextResponse.json(
		{message: 'Cookie name is missing'},
		{status: 400}
	);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
	try {
		const {cookieName, cookieValue} = await request.json();

		if (!cookieName || typeof cookieValue === 'undefined') {
			return NextResponse.json(
				{message: 'Cookie name and value are required.'},
				{status: 400}
			);
		}

		const rememberMe = !!JSON.parse(cookieValue)?.rememberMe;
		const cookieOptions = rememberMe
			? {
				path: '/',
				maxAge: 60 * 60 * 24 * 30,
				httpOnly: true,
				secure: true,
				sameSite: true
			}
			: {
				path: '/',
				secure: true,
				httpOnly: true
			};

		(await cookies()).set(cookieName, cookieValue, cookieOptions);

		return NextResponse.json(
			{message: 'Cookie set successfully.'},
			{status: 200}
		);
	} catch (error) {
		return NextResponse.json(
			{
				message: 'Failed to set cookie.',
				error: error instanceof Error ? error.message : String(error)
			},
			{status: 500}
		);
	}
}

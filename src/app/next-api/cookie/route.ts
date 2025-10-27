import {NextRequest, NextResponse} from 'next/server';
import {cookies} from 'next/headers';
import {LOGIN_COOKIE_EXPIRATION_PERIOD} from '@users/_lib/constants/constants';
import {CookieSameSite} from '@core-adapter/_lib/model/http.type';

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

		const cookieOptions = {
			path: '/',
			...(rememberMe && {
				maxAge: LOGIN_COOKIE_EXPIRATION_PERIOD
			}),
			httpOnly: true,
			secure: true,
			sameSite: 'strict' as CookieSameSite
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

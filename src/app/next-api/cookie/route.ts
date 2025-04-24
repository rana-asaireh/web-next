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

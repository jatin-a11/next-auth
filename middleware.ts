import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  
  const isPublicPath = path ==="/login" || path ==="/signup" || path ==="/verifyemail";

 const token =  req.cookies.get("token")?.value || "";

 if(isPublicPath && token){
  return NextResponse.redirect(new URL("/profile", req.url));
 }

 if(!isPublicPath && !token){
  return NextResponse.redirect(new URL("/login", req.url));
 }


return NextResponse.next();
}


// Apply middleware to specific paths
export const config = {
  matcher: [
    "/",
    "/profile/:path*",
    "/login",
    "/signup",
    "/verifyemail"
  ]
};

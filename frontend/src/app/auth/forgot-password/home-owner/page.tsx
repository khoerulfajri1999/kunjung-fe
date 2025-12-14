import ForgotPassword from "@/components/Auth/ForgetPassword/ForgetPassword";

export default function HomeOwnerForgotPasswordPage() {
    return (
        <div className="flex flex-col mt-30 md:mt-0 items-center md:justify-center min-h-screen bg-[#FCFBF7] px-6">
            <ForgotPassword role="homeOwner" />
        </div>
    );
}

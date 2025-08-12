"use client";
import Input, { InputLabel } from "@/components/Input";
import Loader from "@/components/Loader";
import useSignInStore from "@/hooks/useSignInStore";
import {
  Box,
  Button,
  colors,
  devices,
  Flex,
  fonts,
  fontSizes,
  fontWeights,
  Form,
  H2,
  InputGroup,
  P,
} from "@/styles";
import { Divider, GoogleButton } from "@/styles/buttons";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import styled from "styled-components";

const { FormContainer, FormH2, FormLeft } = Form;

const SignIn = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const supabase = createClient();

  const { password, setPassword } = useSignInStore();
  const [identifier, setIdentifier] = useState("");

  async function getEmailByUsername(username: string): Promise<string | null> {
    const { data, error } = await supabase
      .from("users") // Need Change !! table name
      .select("email")
      .eq("username", username)
      .single();

    if (error || !data) {
      console.error("Error fetching email for username:", error);
      return null;
    }

    return data.email;
  }

  const handleSignIn = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
            scope:
              "https://www.googleapis.com/auth/drive.file openid profile email",
          },
        },
      });

      if (error) throw error;
      if (data?.url) {
        toast.success("Redirecting to Google sign-in...");
        router.push(data.url);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!identifier || !password) {
      toast.error("Please enter both username/email and password.");
      return;
    }

    setLoading(true);
    try {
      let emailToUse: string | null = identifier;

      const isEmail = /\S+@\S+\.\S+/.test(identifier);

      if (!isEmail) {
        emailToUse = await getEmailByUsername(identifier);
        if (!emailToUse) {
          toast.error("Username not found.");
          setLoading(false);
          return;
        }
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: emailToUse as string,
        password,
      });

      if (error) {
        if (error.message === "Invalid login credentials") {
          toast.error("Incorrect username/email or password.");
        } else {
          toast.error(`Sign-in error: ${error.message}`);
        }
        return;
      }

      toast.success("Signed in successfully!");
      router.push("/dashboard");
    } catch (error) {
      console.error("Unexpected sign-in error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <Toaster position="top-center" />
      <CUSlide>
        <FormLeft
          style={{
            backgroundImage: `url('/images/sign-in-page.jpg')`,
            backgroundPosition: "center",
          }}
        />
        {/* Sign In Form */}
        <FormContainer style={{ color: colors.black }}>
          <LogoHeadingWrapper>
            <Logo src="/images/nysus icon dark.png" alt="NYSUS Logo" />
            <FormH2 style={{ margin: 0 }}>Sign In</FormH2>
          </LogoHeadingWrapper>
          <P
            style={{
              fontSize: fontSizes.mediumSmall,
              color: colors.darkGrey700,
              marginTop: 6,
              marginBottom: 24,
            }}
          >
            Sign in to continue enjoying all the benefits of NYSUS. Not have an
            account?{" "}
            <span>
              <Link
                href="/signup"
                style={{ fontWeight: "bold", textDecoration: "underline" }}
              >
                Sign up
              </Link>
            </span>
          </P>
          {/* Google Sign in */}
          <GoogleButton
            onClick={handleSignIn}
            type="button"
            style={{ marginBottom: 8 }}
          >
            <img
              src="/images/google-icon.svg"
              alt="Google Icon"
              style={{ height: 33, width: 33 }}
            />
            Sign in with Google
          </GoogleButton>
          {loading && (
            <Center>
              <H2>
                Signing In... <Loader />
              </H2>
            </Center>
          )}
          {/* Divider with "or" */}
          <Divider style={{ marginTop: 8, marginBottom: 8 }}>
            <span>or</span>
          </Divider>
          {/* Username or Email */}
          <InputGroup style={{ marginBottom: 8 }}>
            <StyledInputLabel htmlFor="username-email-address">
              Username or Email
            </StyledInputLabel>
            <Input
              placeholder="Username or Email@Address"
              name="username-email-address"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
            {/* Password */}
            <InputGroup style={{ marginTop: 2, marginBottom: 8 }}>
              <StyledInputLabel htmlFor="password">Password</StyledInputLabel>
              <PasswordWrapper>
                <Input
                  placeholder="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <ToggleButton
                  type="button"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Hide  password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </ToggleButton>
              </PasswordWrapper>
              <PasswordHint>
                Use 8 or more characters with a mix of letters, numbers &
                symbols
              </PasswordHint>
              {/* Terms and Conditions */}
              <P
                style={{
                  marginTop: 8,
                  fontSize: fontSizes.small,
                  color: colors.darkGrey400,
                }}
              >
                By signing in, you agree to our{" "}
                <Link
                  href="/terms"
                  style={{ color: colors.blue, textDecoration: "underline" }}
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  style={{ color: colors.blue, textDecoration: "underline" }}
                >
                  Privacy Policy
                </Link>
                .
              </P>
              {/* Submit Button */}
              <Button
                onClick={handleEmailPasswordSignIn}
                $grey
                type="submit"
                disabled={loading}
                style={{ marginTop: 8, marginBottom: 8 }}
              >
                {loading ? "Loading..." : "Sign In"}
              </Button>
              {/* SignUp Link */}
              <P
                style={{
                  fontSize: fontSizes.mediumSmall,
                  color: colors.darkGrey700,
                  marginTop: 6,
                  marginBottom: 24,
                }}
              >
                Not have an account?{" "}
                <span>
                  <Link
                    href="/signup"
                    style={{ fontWeight: "bold", textDecoration: "underline" }}
                  >
                    Sign up
                  </Link>
                </span>
              </P>
            </InputGroup>
          </InputGroup>
        </FormContainer>
      </CUSlide>
    </>
  );
};

const CUSlide = styled(Box)`
  height: auto;
  display: flex;
  flex-direction: column;
  background: white;
  min-height: 100vh;

  @media ${devices.tablet} {
    flex-direction: row;
  }
`;

const LogoHeadingWrapper = styled(Flex)`
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  justify-content: flex-start;
  width: 100%;

  @media ${devices.tablet} {
    justify-content: flex-start;
    margin-top: 24px;
  }
`;

const Logo = styled.img`
  height: 66px;
  width: auto;
  object-fit: contain;
  margin-bottom: 0;
`;

const Center = styled(Box)`
  flex: 1 1 auto;
  display: flex;
  align-items: center;
`;

const StyledInputLabel = styled(InputLabel)`
  font-family: ${fonts.default};
  font-weight: ${fontWeights.default};
  font-size: ${fontSizes.mediumSmall};
  color: ${colors.darkGrey700};
`;

const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${colors.darkGrey700};
  font-size: ${fontSizes.mediumSmall};
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
`;

const PasswordHint = styled(P)`
  font-size: ${fontSizes.small};
  color: ${colors.darkGrey400};
  margin-top: 4px;
`;

export default SignIn;

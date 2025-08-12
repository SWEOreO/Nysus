"use client";
import Input, { InputLabel } from "@/components/Input";
import Loader from "@/components/Loader";
import useSignUpStore from "@/hooks/useSignUpStore";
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

const { FormContainer, FormH2, FormLeft, Submit } = Form;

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

const Logo = styled.img`
  height: 66px;
  width: auto;
  object-fit: contain;
  align-self: center;
  margin-bottom: 24px;
`;

const StyledInputLabel = styled(InputLabel)`
  font-family: ${fonts.default};
  font-weight: ${fontWeights.default};
  font-size: ${fontSizes.mediumSmall};
  color: ${colors.darkGrey700};
`;

const Center = styled(Box)`
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PasswordHint = styled(P)`
  font-size: ${fontSizes.small};
  color: ${colors.darkGrey400};
  margin-top: 4px;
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

const PasswordWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const LogoHeadingWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  @media ${devices.tablet} {
    justify-content: flex-start;
  }

  ${H2} {
    margin: 0;
  }
`;

const RoleSelectionGroup = styled(InputGroup)`
  margin-bottom: 12px; /* Adjust spacing as needed */
`;

const RadioButtonContainer = styled(Flex)`
  gap: 20px;
  margin-top: 8px;
`;

const RadioButtonLabel = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: ${fontSizes.mediumSmall};
  color: ${colors.darkGrey700};
`;

const RadioInput = styled.input`
  margin-right: 8px;
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid ${colors.darkGrey400};
  border-radius: 50%;
  outline: none;
  transition: all 0.2s ease-in-out;

  &:checked {
    background-color: ${colors.blue};
    border-color: ${colors.blue};
    box-shadow: 0 0 0 3px ${colors.blue}30; /* Light blue shadow */
  }

  &:focus {
    box-shadow: 0 0 0 3px ${colors.blue}50;
  }
`;

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedRole, setSelectedRole] = useState("buyer");

  const formState = useSignUpStore((state) => state);

  const supabase = createClient();
  const router = useRouter();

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

      if (error) {
        toast.error("Google Sign In failed. Please try again.");
        throw error;
      }
      toast.success("Redirecting to Google sign-in...");

      if (data?.url) {
        router.push(data.url);
      }
    } catch (error) {
      console.error("Google Sign Up error:", error);
    } finally {
      setLoading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password, confirmPassword, username } = formState;

    if (!email || !password || !confirmPassword || !username || !selectedRole) {
      toast.error("Please fill in all fields and select a role.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }
    if (username.length < 3) {
      toast.error("Username must be at least 3 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username, role: selectedRole },
          emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
        },
      });

      if (error) {
        toast.error(`Signup failed: ${error.message}`);
      } else {
        toast.success("Signup successful! Please sign in.");
        formState.reset();
        router.push("/signin");
      }
    } catch (err) {
      toast.error("An unexpected error occurred.");
      console.error("Signup error:", err);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const form = (
    <FormContainer
      style={{ color: colors.black, justifyContent: "flex-start" }}
    >
      <LogoHeadingWrapper>
        <Logo src="/images/nysus icon dark.png" />
        <FormH2>Sign Up</FormH2>
      </LogoHeadingWrapper>
      <P
        style={{
          fontSize: fontSizes.mediumSmall,
          color: colors.darkGrey700,
          marginTop: 6,
          marginBottom: 33,
        }}
      >
        Sign up now to enjoy the full NYSUS experience. Already have an account?{" "}
        <span>
          <Link
            href="/signin"
            style={{ fontWeight: "bold", textDecoration: "underline" }}
          >
            Sign in
          </Link>
        </span>
      </P>
      {/* Google Sign up */}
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
      <Divider>
        <span>or</span>
      </Divider>
      {/* Sign Up Form */}
      <Flex $direction="column" $padding="6px 0">
        {/* Username */}
        <InputGroup>
          <StyledInputLabel htmlFor="username">Username</StyledInputLabel>
          <Input
            placeholder="Username"
            name="username"
            value={formState.username}
            onChange={(e) => formState.setUsername(e.target.value)}
          />
        </InputGroup>
        {/* Email */}
        <InputGroup>
          <StyledInputLabel htmlFor="email-address">Email</StyledInputLabel>
          <Input
            placeholder="Email@Address"
            name="email-address"
            value={formState.email}
            onChange={(e) => formState.setEmail(e.target.value)}
          />
        </InputGroup>

        {/* Role Selection*/}
        <RoleSelectionGroup>
          <StyledInputLabel>I am a...</StyledInputLabel>
          <RadioButtonContainer $direction="row">
            <RadioButtonLabel>
              <RadioInput
                type="radio"
                name="role"
                value="buyer"
                checked={selectedRole === "buyer"}
                onChange={() => setSelectedRole("buyer")}
              />
              Buyer
            </RadioButtonLabel>
            <RadioButtonLabel>
              <RadioInput
                type="radio"
                name="role"
                value="artist"
                checked={selectedRole === "artist"}
                onChange={() => setSelectedRole("artist")}
              />
              Artist
            </RadioButtonLabel>
          </RadioButtonContainer>
        </RoleSelectionGroup>

        {/* Password */}
        <InputGroup style={{ marginTop: 12 }}>
          <StyledInputLabel htmlFor="password">Password</StyledInputLabel>
          <PasswordWrapper>
            <Input
              placeholder="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formState.password}
              onChange={(e) => formState.setPassword(e.target.value)}
            />
            <ToggleButton type="button" onClick={togglePasswordVisibility}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </ToggleButton>
          </PasswordWrapper>
          <PasswordHint style={{ color: colors.darkGrey400 }}>
            Use 6 or more characters with a mix of letters, numbers & symbols
          </PasswordHint>
        </InputGroup>
        {/* Confirm Password */}
        <InputGroup style={{ marginTop: 12 }}>
          <StyledInputLabel htmlFor="confirmPassword">
            Confirm Password
          </StyledInputLabel>
          <PasswordWrapper>
            <Input
              placeholder="Confirm Password"
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              value={formState.confirmPassword}
              onChange={(e) => formState.setConfirmPassword(e.target.value)}
            />
            <ToggleButton
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              <span
                className="absolute inset-y-0 right-0 px-3 flex items-center cursor-pointer"
                onClick={togglePasswordVisibility}
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </span>
            </ToggleButton>
          </PasswordWrapper>
          <PasswordHint style={{ color: colors.darkGrey400 }}>
            Must match the password exactly
          </PasswordHint>
        </InputGroup>
        {/* Terms and Conditions */}
        <P
          style={{
            marginTop: 12,
            fontSize: fontSizes.small,
            color: colors.darkGrey400,
          }}
        >
          By signing up, you agree to our{" "}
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
          onClick={submit}
          $grey
          type="submit"
          disabled={loading}
          style={{ marginTop: 12 }}
        >
          {loading ? "Loading" : "Submit"}
        </Button>
        {/* SignIn Link */}
        <P
          style={{
            marginTop: 12,
            fontSize: fontSizes.mediumSmall,
            color: colors.darkGrey700,
          }}
        >
          Already have an account?{" "}
          <span>
            <Link
              href="/signin"
              style={{ fontWeight: "bold", textDecoration: "underline" }}
            >
              Sign in
            </Link>
          </span>
        </P>
      </Flex>
    </FormContainer>
  );

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <CUSlide>
        <FormLeft
          style={{
            backgroundImage: `url('/images/sign-up-page.jpg')`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "left center",
            backgroundSize: "cover",
            minHeight: "100vh",
          }}
        />
        {form}
      </CUSlide>
    </>
  );
};

export default SignUp;

"use client";

import {
  createUserWallet,
  getUSDCBalanceV2,
  sendUSDC,
  testSwapUSDCtoSOL,
} from "@/actions/walletActionsV2";
import Header from "@/components/Header";
import InputField from "@/components/InputField/InputField";
import AppLayout from "@/components/Layouts/AppLayout";
import { toastSettings } from "@/constants";
import { createClient } from "@/utils/supabase/client";

import {
  borderRadius,
  Box,
  Button,
  colors,
  devices,
  Flex,
  fontSizes,
  fontWeights,
  LoadingSpinner,
  MaxWidthWrapper,
  padding,
  Row,
  transitionCss,
} from "@/styles";
import { H1, H2, P, SubTitle } from "@/styles/text";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaArrowRight, FaCopy, FaSyncAlt } from "react-icons/fa";
import { toast } from "react-toastify";
import styled from "styled-components";

const SOLANA_RPC_URL =
  process.env.NODE_ENV === "development"
    ? "https://api.devnet.solana.com"
    : "https://api.mainnet-beta.solana.com";

export default function PayPage() {
  const [walletInfo, setWalletInfo] = useState<{
    address: string;
    balance: number;
  } | null>(null);
  const [previousBalance, setPreviousBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sendAmount, setSendAmount] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [sendMethod, setSendMethod] = useState<"address" | "email">("address");
  const [sendingPayment, setSendingPayment] = useState(false);
  const [transactionResult, setTransactionResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [swapping, setSwapping] = useState(false);
  const supabase = createClient();

  // Fetch wallet info on load and periodically
  useEffect(() => {
    const fetchData = async () => {
      await fetchWalletInfo();
    };
    fetchData();

    // Set up interval to refresh balance every 60 seconds
    const intervalId = setInterval(fetchWalletInfo, 60000);

    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, []);

  const fetchWalletInfo = async () => {
    try {
      // Get the wallet address from user data
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        setError("Authentication required");
        setLoading(false);
        return;
      }

      const { data: walletData, error: walletError } = await supabase
        .from("user_wallets")
        .select("solana_address")
        .eq("user_id", user.id)
        .single();

      if (walletError || !walletData) {
        // If wallet not found but no other error, user needs to set up wallet
        setWalletInfo(null);
        setLoading(false);
        return;
      }

      const balance = await getUSDCBalanceV2(walletData.solana_address);

      // Check if balance increased (and not the first load)
      if (walletInfo && previousBalance !== null && balance > previousBalance) {
        const difference = balance - previousBalance;
        toast.success(`You've received $${difference.toFixed(2)}!`, {
          position: "top-right",
          autoClose: 5000,
        });
      }

      // Store previous balance before updating wallet info
      if (walletInfo) {
        setPreviousBalance(walletInfo.balance);
      } else {
        setPreviousBalance(balance);
      }

      setWalletInfo({
        address: walletData.solana_address,
        balance,
      });
      setError(null);
    } catch (err) {
      console.error("Error fetching wallet info:", err);
      setError("Failed to load wallet information");
    } finally {
      setLoading(false);
    }
  };

  const handleSetupWallet = async () => {
    setLoading(true);
    setError(null);
    try {
      // Call the new createUserWallet function
      const result = await createUserWallet();

      if (result.success) {
        // If wallet was created successfully, set the wallet info
        if (result.wallet) {
          setWalletInfo({
            address: result.wallet.address,
            balance: result.wallet.balance,
          });
        } else {
          // Refresh wallet info to get the latest data
          await fetchWalletInfo();
        }
      } else {
        // If there was an error creating the wallet, show the error
        setError(result.message);
        // Try to fetch wallet info anyway in case the wallet exists
        await fetchWalletInfo();
      }
    } catch (err) {
      console.error("Error setting up wallet:", err);
      setError("Failed to set up wallet");
    } finally {
      setLoading(false);
    }
  };

  const handleSendPayment = async () => {
    setSendingPayment(true);
    setTransactionResult(null);

    try {
      const amount = parseFloat(sendAmount);

      if (isNaN(amount) || amount <= 0) {
        setTransactionResult({
          success: false,
          message: "Please enter a valid amount",
        });
        return;
      }

      let result;

      if (sendMethod === "address") {
        if (!recipientAddress.trim()) {
          setTransactionResult({
            success: false,
            message: "Please enter a recipient address",
          });
          return;
        }

        result = await sendUSDC(amount, recipientAddress);
      } else {
        if (!recipientEmail.trim()) {
          setTransactionResult({
            success: false,
            message: "Please enter a recipient email",
          });
          return;
        }

        // Note: You'll need to implement sendUSDCByContact in walletActionsV2.ts
        // For now, we'll show an error message
        setTransactionResult({
          success: false,
          message: "Sending by email is not yet implemented in the new version",
        });
        return;
      }

      if (result.success) {
        setTransactionResult({
          success: true,
          message: "Payment sent successfully!",
        });

        // Clear form fields
        setSendAmount("");
        setRecipientAddress("");
        setRecipientEmail("");

        // Refresh wallet info to show updated balance
        fetchWalletInfo();
      } else {
        setTransactionResult({
          success: false,
          message: result.message || "Failed to send payment",
        });
        toast(result.error, {
          ...toastSettings,
          type: "error",
        });
      }
    } catch (err: any) {
      console.error("Error sending payment:", err);
      setTransactionResult({
        success: false,
        message: "An error occurred while sending payment",
      });
      toast(err as string, {
        ...toastSettings,
        type: "error",
      });
    } finally {
      setSendingPayment(false);
    }
  };

  const handleTestSwap = async () => {
    if (!walletInfo?.address) return;

    setSwapping(true);
    try {
      // Use a very small amount for testing (0.1 USDC)
      const result = await testSwapUSDCtoSOL(walletInfo.address, 0.2);

      if (result.success) {
        toast.success("Successfully swapped 0.1 USDC to SOL!", {
          position: "top-right",
          autoClose: 5000,
        });
      } else {
        toast.error(`Swap failed: ${result.message}`, {
          position: "top-right",
          autoClose: 5000,
        });
      }

      // Refresh wallet info to show updated balances
      await fetchWalletInfo();
    } catch (err) {
      console.error("Error testing USDC to SOL swap:", err);
      toast.error("Failed to test USDC to SOL swap", {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setSwapping(false);
    }
  };

  // Render wallet setup UI if no wallet exists
  if (!walletInfo && !loading) {
    return (
      <AppLayout $isDark hideSideBar>
        <Bg>
          <Header hideLinks />
          <Container>
            <MaxWidthWrapper>
              <WalletSetupCard>
                <H1>Payments</H1>
                <H2 style={{ color: colors.lightGrey100 }}>
                  Set Up Your Wallet
                </H2>
                <P
                  style={{
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginTop: 16,
                    marginBottom: 24,
                    maxWidth: 400,
                  }}
                >
                  To send and receive payments, you need to set up your digital
                  wallet. This is a secure way to manage your funds within
                  Nysus.
                </P>
                <Button
                  onClick={handleSetupWallet}
                  disabled={loading}
                  style={{
                    width: "100%",
                    backgroundColor: loading
                      ? colors.darkGrey400
                      : colors.electric,
                    padding: "12px 24px",
                    fontSize: fontSizes.mediumSmall,
                    fontWeight: fontWeights.bold,
                  }}
                >
                  {loading ? "Setting up..." : "Set Up Wallet"}
                </Button>
                {error && <ErrorMessage>{error}</ErrorMessage>}
              </WalletSetupCard>
            </MaxWidthWrapper>
          </Container>
        </Bg>
      </AppLayout>
    );
  }

  const handleCopyAddress = () => {
    if (walletInfo?.address) {
      navigator.clipboard.writeText(walletInfo.address);
      toast("Wallet address copied to clipboard!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <AppLayout hideSideBar $isDark>
      <Bg>
        <Header hideLinks />
        <Container>
          <MaxWidthWrapper>
            <Row>
              <WalletCard>
                {loading ? (
                  <LoadingContainer>
                    <LoadingDot
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                    />
                    <LoadingDot
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: 0.2,
                      }}
                    />
                    <LoadingDot
                      animate={{ y: [0, -10, 0] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: 0.4,
                      }}
                    />
                  </LoadingContainer>
                ) : error ? (
                  <ErrorMessage>{error}</ErrorMessage>
                ) : (
                  <>
                    <BalanceSection>
                      <P>Balance</P>
                      <BalanceAmount>
                        ${walletInfo?.balance.toFixed(2)}
                        <RefreshButton
                          onClick={fetchWalletInfo}
                          title="Refresh balance"
                        >
                          <FaSyncAlt size={16} />
                        </RefreshButton>
                        {/* <TestSwapButton
                          onClick={handleTestSwap}
                          disabled={swapping}
                          title="Test USDC to SOL swap (0.1 USDC)"
                        >
                          {swapping ? (
                            <LoadingSpinner style={{ fontSize: 24 }} />
                          ) : (
                            "Test Swap"
                          )}
                        </TestSwapButton> */}
                      </BalanceAmount>
                      <WalletAddress onClick={handleCopyAddress}>
                        <span>
                          {walletInfo?.address.slice(0, 6)}...
                          {walletInfo?.address.slice(-4)}
                        </span>

                        <FaCopy size={14} />
                      </WalletAddress>
                      <SubTitle>
                        This uses USDC under the hood. Right now you are using
                        USDC on <b>Solana</b>, on the <b>{SOLANA_RPC_URL}</b>
                      </SubTitle>
                    </BalanceSection>
                  </>
                )}
              </WalletCard>
              {!loading && !!!error && (
                <Box
                  style={{
                    flex: "1 1 auto",
                    background: "#00000042",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    padding: "0px 12px",
                    borderRadius: borderRadius,
                  }}
                >
                  <ActionTabs>
                    <ActionTab active={true}>Send</ActionTab>
                  </ActionTabs>

                  <SendSection>
                    <TabContainer>
                      <Tab
                        active={sendMethod === "address"}
                        onClick={() => setSendMethod("address")}
                      >
                        By Address
                      </Tab>
                      <Tab
                        active={sendMethod === "email"}
                        onClick={() => setSendMethod("email")}
                      >
                        By Email
                      </Tab>
                    </TabContainer>

                    <Row>
                      <InputGroup style={{ flex: "1 1 auto", width: "100%" }}>
                        <InputField
                          label="Amount"
                          type="number"
                          placeholder="0.00"
                          value={sendAmount}
                          onChange={(e) => setSendAmount(e.target.value)}
                          min="0"
                          step="0.01"
                        />
                        <MinimumAmountNote>
                          Minimum send amount: $5.00
                        </MinimumAmountNote>
                      </InputGroup>

                      {sendMethod === "address" ? (
                        <InputGroup style={{ flex: "1 1 auto", width: "100%" }}>
                          <InputField
                            label="Recipient Address"
                            placeholder="Solana address"
                            value={recipientAddress}
                            onChange={(e) =>
                              setRecipientAddress(e.target.value)
                            }
                          />
                        </InputGroup>
                      ) : (
                        <InputGroup style={{ flex: "1 1 auto", width: "100%" }}>
                          <InputField
                            label="Recipient Email"
                            type="email"
                            placeholder="email@example.com"
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                          />
                        </InputGroup>
                      )}
                    </Row>

                    <Button
                      onClick={handleSendPayment}
                      disabled={sendingPayment || !sendAmount}
                      style={{
                        marginTop: 16,
                        backgroundColor:
                          sendingPayment || !sendAmount
                            ? colors.darkGrey400
                            : colors.electric,
                        padding: "16px 24px",
                        marginLeft: "auto",
                      }}
                    >
                      {sendingPayment ? (
                        <ButtonContent>
                          <LoadingSpinner />
                          <span>Sending...</span>
                        </ButtonContent>
                      ) : (
                        <ButtonContent>
                          <span>Send Payment</span>
                          <FaArrowRight style={{ marginLeft: 8 }} />
                        </ButtonContent>
                      )}
                    </Button>

                    {transactionResult && (
                      <ResultMessage success={transactionResult.success}>
                        {transactionResult.message}
                      </ResultMessage>
                    )}
                  </SendSection>
                </Box>
              )}
            </Row>
          </MaxWidthWrapper>
        </Container>
      </Bg>
    </AppLayout>
  );
}

// Styled Components
const Container = styled(Box)`
  flex-direction: column;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 120px auto;
  padding: 40px ${padding.mobileX}px;

  @media ${devices.tablet} {
    padding: 40px ${padding.defaultX}px;
  }
`;

const WalletSetupCard = styled(Box)`
  padding: 24px;
  width: 100%;
  text-align: center;
  max-width: 600px;
  margin: auto;
`;

const WalletCard = styled(Flex)`
  background-color: rgb(37 39 41 / 72%);
  border-radius: ${borderRadius}px;
  padding: 24px;
  width: 100%;
  ${transitionCss}
  backdrop-filter: blur(60px);
  -webkit-backdrop-filter: blur(60px);
  flex-direction: column;
  flex: 2;
  @media ${devices.tablet} {
    align-self: stretch;
  }
`;

const LoadingContainer = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
`;

const LoadingDot = styled(motion.div)`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${colors.blue};
  margin: 0 4px;
`;

const ButtonContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BalanceSection = styled(Flex)`
  margin-bottom: 12px;
  flex-direction: column;
  gap: 16px;
  text-align: center;
  padding: 12px;
`;

const BalanceAmount = styled(Flex)`
  font-size: 48px;
  font-weight: ${fontWeights.bold};
  color: ${colors.white};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  flex-direction: row;
  align-items: center;
  justify-content: center;
`;

const WalletAddress = styled(Flex)`
  font-size: ${fontSizes.small};
  color: ${colors.lightGrey100};
  background-color: ${colors.appBlack};
  padding: 8px 16px;
  border-radius: ${borderRadius}px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
  cursor: pointer;
  ${transitionCss}
  margin: auto;
`;

const SendSection = styled(Flex)`
  padding-top: 12px;
  flex-direction: column;
  gap: 12px;
`;

const InputGroup = styled(Box)``;

const TabContainer = styled(Flex)`
  margin-bottom: 24px;
  text-align: center;
  justify-content: center;
  align-items: center;
`;

const Tab = styled.button<{ active: boolean }>`
  background: none;
  border: none;
  padding: 12px 16px;
  font-size: ${fontSizes.default};
  color: ${(props) => (props.active ? colors.white : colors.lightGrey100)};
  cursor: pointer;
  position: relative;
  ${transitionCss}

  &:after {
    content: "";
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: ${(props) =>
      props.active ? colors.electric : "transparent"};
    ${transitionCss};
  }

  &:hover {
    color: ${colors.white};

    &:after {
      background-color: ${(props) =>
        props.active ? colors.electric : colors.white};
    }
  }
`;

const ErrorMessage = styled.div`
  color: ${colors.red};
  margin-top: 16px;
  padding: 16px;
  background-color: rgba(255, 59, 48, 0.1);
  border-left: 4px solid ${colors.red};
  border-radius: ${borderRadius}px;
  font-size: ${fontSizes.small};
`;

const ResultMessage = styled.div<{ success: boolean }>`
  color: ${(props) => (props.success ? colors.green : colors.red)};
  margin-top: 16px;
  padding: 16px;
  background-color: ${(props) =>
    props.success ? "rgba(52, 199, 89, 0.1)" : "rgba(255, 59, 48, 0.1)"};
  border-left: 4px solid
    ${(props) => (props.success ? colors.green : colors.red)};
  border-radius: ${borderRadius}px;
  font-size: ${fontSizes.small};
`;

const Bg = styled(Box)`
  background-image: url("/images/paybg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: scroll;
  flex: 1;
  // this is due to the app layout
  overflow-y: scroll;

  @media ${devices.tablet} {
    background-attachment: fixed;
  }
`;

const ActionTabs = styled(Flex)`
  margin-bottom: 24px;
  text-align: center;
  justify-content: center;
  align-items: center;
`;

const ActionTab = styled.button<{ active: boolean }>`
  background: none;
  border: none;
  padding: 12px 16px;
  font-size: ${fontSizes.default};
  color: ${(props) => (props.active ? colors.white : colors.lightGrey100)};
  cursor: pointer;
  position: relative;
  ${transitionCss}

  &:after {
    content: "";
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: ${(props) =>
      props.active ? colors.electric : "transparent"};
    ${transitionCss};
  }

  &:hover {
    color: ${colors.white};

    &:after {
      background-color: ${(props) =>
        props.active ? colors.electric : colors.white};
    }
  }
`;

const RefreshButton = styled.button`
  background: none;
  border: none;
  color: ${colors.electric};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: all 0.2s ease;
  margin-left: 12px;
  position: relative;
  top: -4px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const MinimumAmountNote = styled.div`
  font-size: ${fontSizes.small};
  color: ${colors.lightGrey100};
  margin-top: 4px;
  padding-left: 2px;
`;

const TestSwapButton = styled.button`
  background: ${colors.darkGrey400};
  border: 1px solid ${colors.electric};
  color: ${colors.electric};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: ${fontSizes.small};
  transition: all 0.2s ease;
  margin-left: 12px;
  position: relative;
  top: -4px;

  &:hover {
    background-color: rgba(0, 123, 255, 0.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

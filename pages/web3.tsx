import {
  Address,
  ConnectButton,
  Connector,
  NFTCard,
  useAccount,
} from "@ant-design/web3";

import {
  Mainnet,
  MetaMask,
  WagmiWeb3ConfigProvider,
} from "@ant-design/web3-wagmi";
import { message } from "antd";
import { http, useReadContract, useWatchContractEvent } from "wagmi";

const CallTest = () => {
  const { account } = useAccount();
  const result = useReadContract({
    abi: [
      {
        type: "function",
        name: "balanceOf",
        stateMutability: "view",
        inputs: [{ name: "account", type: "address" }],
        outputs: [{ type: "uint256" }],
      },
    ],
    address: "0xEcd0D12E21805803f70de03B72B1C162dB0898d9",
    functionName: "balanceOf",
    args: [account?.address as `0x${string}`],
  });

  useWatchContractEvent({
    address: "0xEcd0D12E21805803f70de03B72B1C162dB0898d9",
    abi: [
      {
        anonymous: false,
        inputs: [
          {
            indexed: false,
            internalType: "address",
            name: "minter",
            type: "address",
          },
          {
            indexed: false,
            internalType: "uint256",
            name: "amount",
            type: "uint256",
          },
        ],
        name: "Minted",
        type: "event",
      },
    ],
    eventName: "Minted",
    onLogs() {
      message.success("new minted!");
    },
  });

  return <div>{result.data?.toString()}</div>;
};

export default function web3() {
  return (
    <WagmiWeb3ConfigProvider
      chains={[Mainnet]}
      transports={{
        [Mainnet.id]: http(
          "https://api.zan.top/node/v1/eth/mainnet/630c76210d15484390b71033ba0781a4"
        ),
      }}
      wallets={[MetaMask()]}
    >
      <Address
        format
        address="0xEcd0D12E21805803f70de03B72B1C162dB0898d9"
      ></Address>
      <NFTCard
        address="0xEcd0D12E21805803f70de03B72B1C162dB0898d9"
        tokenId={641}
      ></NFTCard>
      <Connector>
        <ConnectButton></ConnectButton>
      </Connector>
      <CallTest></CallTest>
    </WagmiWeb3ConfigProvider>
  );
}

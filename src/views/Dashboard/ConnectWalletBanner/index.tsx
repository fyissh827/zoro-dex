/* eslint-disable react/react-in-jsx-scope -- Unaware of jsxImportSource */
/** @jsxImportSource @emotion/react */

import illustration from './illustration.png';
import { useStyles } from './styles';

import Paper from '@mui/material/Paper';
import {
  Typography,
  Modal,
  Box,
} from '@mui/material';

import { PrimaryButton } from '@/components';
import { useAuth } from '@/context/AuthContext';

import React, { useState } from 'react';

import { useTranslation } from '@/translation';
import { useConnectWallet } from '@web3-onboard/react';

import { ethers } from 'ethers';

export interface ConnectWalletBannerUiProps {
  isWalletConnected: boolean;
  openAuthModal: () => void;
}

const CONTRACT_ADDRESS =
  '0x02fb56db1ab7b0db13bd27e9754dbeebbea4e461';

const ABI = [
  'function totalSupply() view returns (uint256)',
];

export const ConnectWalletBannerUi: React.FC<
  ConnectWalletBannerUiProps
> = ({
  isWalletConnected,
  openAuthModal,
  ...containerProps
}) => {
  const { t } = useTranslation();

  const styles = useStyles();

  const [{ wallet, connecting }, connect] =
    useConnectWallet();

  const [openModal, setOpenModal] =
    useState(false);

  const [totalSupply, setTotalSupply] =
    useState('');

  const [loading, setLoading] =
    useState(false);

  if (isWalletConnected) {
    return null;
  }

  const handleContractCall = async () => {
    try {
      setLoading(true);

      const provider =
       new ethers.providers.JsonRpcProvider(
          'https://eth.llamarpc.com',
        );

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        provider,
      );

      const supply =
        await contract.totalSupply();
     
      setTotalSupply(supply.toString());

      setOpenModal(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Paper
        css={styles.container}
        {...containerProps}
        className='connect-wallet-card-wrap ml-10'
      >
        <div css={styles.content}>
          <Typography
            variant='h1'
            css={styles.title}
          >
            {t(
              'dashboard.connectWalletBanner.title',
            )}
          </Typography>

          <Typography css={styles.description}>
            {t(
              'dashboard.connectWalletBanner.description',
            )}
          </Typography>

          <div className='psd'>
            {/* CONTRACT CALL BUTTON */}
            <PrimaryButton
              css={styles.button}
              onClick={handleContractCall}
              className='custom-btn-wrap ml-10'
            >
              {loading
                ? 'Loading...'
                : t(
                    'dashboard.contractCallBanner.buttonLabel',
                  )}
            </PrimaryButton>

            {/* CONNECT WALLET BUTTON */}
            <PrimaryButton
              css={styles.button}
              onClick={
                wallet
                  ? openAuthModal
                  : async () => await connect()
              }
              className='custom-btn-wrap ml-10'
            >
              {t(
                'dashboard.connectWalletBanner.buttonLabel',
              )}
            </PrimaryButton>
          </div>
        </div>

        {/* <div css={styles.illustrationContainer}>
          <img
            src={illustration}
            css={styles.illustration}
            alt={t("dashboard.connectWalletBanner.illustration.alt")}
          />
        </div> */}
      </Paper>

      {/* MODAL */}
        <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            bgcolor: '#202a37',
            border: '1px solid #2f3b4c',
            borderRadius: '16px',
            boxShadow: 24,
            p: 4,
            color: '#fff',
          }}
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setOpenModal(false)}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '24px',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
      
          {/* TITLE */}
          <Typography
            variant='h5'
            sx={{
              fontWeight: 700,
              marginBottom: '12px',
            }}
          >
            {t(
              'dashboard.contractCallBanner.buttonLabel',
            )}
          </Typography>
      
          {/* DESCRIPTION */}
          <Typography
            sx={{
              opacity: 0.9,
              marginBottom: '24px',
            }}
          >
            {t(
              'dashboard.contractCallBanner.description',
            )}
          </Typography>
      
          {/* TOTAL SUPPLY */}
          <Typography
            sx={{
              fontSize: '18px',
              fontWeight: 600,
              wordBreak: 'break-word',
            }}
          >
            {totalSupply}
          </Typography>
        </Box>
      </Modal>
    </>
  );
};

const ConnectWalletBanner: React.FC = () => {
  const { accountAddress, openAuthModal } =
    useAuth();

  return (
    <ConnectWalletBannerUi
      isWalletConnected={!!accountAddress}
      openAuthModal={openAuthModal}
    />
  );
};

export default ConnectWalletBanner;
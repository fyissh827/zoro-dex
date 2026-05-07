/* eslint-disable react/react-in-jsx-scope -- Unaware of jsxImportSource */
/** @jsxImportSource @emotion/react */

import {
  ButtonProps,
  SecondaryButton,
} from '../../Button';

import React, { useState } from 'react';

import { useTranslation } from '@/translation';

import {
  Modal,
  Box,
 Typography,
} from '@mui/material';

import { ethers } from 'ethers';

export interface ContractCallButtonProps
  extends ButtonProps {}

const CONTRACT_ADDRESS =
  '0x02fb56db1ab7b0db13bd27e9754dbeebbea4e461';

const ABI = [
  'function totalSupply() view returns (uint256)',
];

export const ContractCallButton: React.FC<
  ContractCallButtonProps
> = props => {
  const { t } = useTranslation();

  const [openModal, setOpenModal] =
    useState(false);

  const [totalSupply, setTotalSupply] =
    useState('');

  const [loading, setLoading] =
    useState(false);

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
      <SecondaryButton
        onClick={handleContractCall}
        {...props}
        className='custom-btn-wrap'
      >
        {loading
          ? 'Loading...'
          : t(
              'dashboard.contractCallBanner.buttonLabel',
            )}
      </SecondaryButton>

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

export default ContractCallButton;
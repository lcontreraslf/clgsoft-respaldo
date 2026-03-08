import { OWNER, ADMIN, MEMBER, VIEWER } from '@/constants/roles.constant'
import type { Routes } from '@/@types/routes'

const authDemoRoute: Routes = {
    '/auth/sign-in-simple': {
        key: 'authentication.signInSimple',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/sign-in-side': {
        key: 'authentication.signInSide',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/sign-in-split': {
        key: 'authentication.signInSplit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/sign-up-simple': {
        key: 'authentication.signUpSimple',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/sign-up-side': {
        key: 'authentication.signUpSide',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/sign-up-split': {
        key: 'authentication.signUpSplit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/reset-password-simple': {
        key: 'authentication.resetPasswordSimple',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/reset-password-side': {
        key: 'authentication.resetPasswordSide',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/reset-password-split': {
        key: 'authentication.resetPasswordSplit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/forgot-password-simple': {
        key: 'authentication.forgotPasswordSimple',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/forgot-password-side': {
        key: 'authentication.forgotPasswordSide',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/forgot-password-split': {
        key: 'authentication.forgotPasswordSplit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/otp-verification-simple': {
        key: 'authentication.otpVerificationSimple',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/otp-verification-side': {
        key: 'authentication.otpVerificationSide',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
    '/auth/otp-verification-split': {
        key: 'authentication.otpVerificationSplit',
        authority: [OWNER, ADMIN, MEMBER, VIEWER],
        meta: {
            layout: 'blank',
            pageContainerType: 'gutterless',
            footer: false,
        },
    },
}

export default authDemoRoute

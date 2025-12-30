package com.gymates.app.navigation

import androidx.compose.runtime.Composable
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import com.gymates.app.ui.screen.ForgotPasswordScreen
import com.gymates.app.ui.screen.HomeScreen
import com.gymates.app.ui.screen.LoginScreen
import com.gymates.app.ui.screen.RegisterScreen
import com.gymates.app.ui.screen.ResetPasswordScreen
import com.gymates.app.ui.viewmodel.AuthViewModel

sealed class Screen(val route: String) {
    object Login : Screen("login")
    object Register : Screen("register")
    object ForgotPassword : Screen("forgot_password")
    object ResetPassword : Screen("reset_password")
    object Home : Screen("home")
}

@Composable
fun NavGraph(
    navController: NavHostController,
    startDestination: String,
    authViewModel: AuthViewModel,
    onGoogleSignInClick: () -> Unit,
    onLogout: () -> Unit,
    tokenManager: com.gymates.app.data.local.TokenManager
) {
    
    NavHost(
        navController = navController,
        startDestination = startDestination
    ) {
        composable(Screen.Login.route) {
            LoginScreen(
                viewModel = authViewModel,
                onLoginSuccess = {
                    navController.navigate(Screen.Home.route) {
                        popUpTo(Screen.Login.route) { inclusive = true }
                    }
                    authViewModel.resetState()
                },
                onNavigateToRegister = {
                    navController.navigate(Screen.Register.route)
                    authViewModel.resetState()
                },
                onNavigateToForgotPassword = {
                    navController.navigate(Screen.ForgotPassword.route)
                    authViewModel.resetState()
                },
                onGoogleSignInClick = onGoogleSignInClick
            )
        }
        
        composable(Screen.Register.route) {
            RegisterScreen(
                viewModel = authViewModel,
                onRegisterSuccess = {
                    navController.navigate(Screen.Home.route) {
                        popUpTo(Screen.Register.route) { inclusive = true }
                    }
                    authViewModel.resetState()
                },
                onNavigateToLogin = {
                    navController.popBackStack()
                    authViewModel.resetState()
                },
                onGoogleSignInClick = onGoogleSignInClick
            )
        }
        
        composable(Screen.ForgotPassword.route) {
            ForgotPasswordScreen(
                viewModel = authViewModel,
                onNavigateBack = {
                    navController.popBackStack()
                    authViewModel.resetState()
                },
                onNavigateToResetPassword = {
                    navController.navigate(Screen.ResetPassword.route)
                    authViewModel.resetState()
                }
            )
        }
        
        composable(Screen.ResetPassword.route) {
            ResetPasswordScreen(
                viewModel = authViewModel,
                onResetSuccess = {
                    navController.navigate(Screen.Login.route) {
                        popUpTo(Screen.ForgotPassword.route) { inclusive = true }
                    }
                    authViewModel.resetState()
                },
                onNavigateBack = {
                    navController.popBackStack()
                    authViewModel.resetState()
                }
            )
        }
        
        composable(Screen.Home.route) {
            HomeScreen(
                onLogout = {
                    authViewModel.logout()
                    onLogout()
                }
            )
        }
    }
}

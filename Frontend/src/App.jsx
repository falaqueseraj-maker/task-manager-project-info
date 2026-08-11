import { GoogleOAuthProvider } from "@react-oauth/google"
import { AuthProvider } from "./app/configurations/useAuth"
import { ToasterProvider } from "./app/configurations/useToaster"
import RouteContainer from "./app/RouteContainer"

function App() {

  return (
    <>
      <GoogleOAuthProvider clientId="734371167441-7mccfngq4pu10jmo815lb60m6avekji8.apps.googleusercontent.com">
        <ToasterProvider>
          <AuthProvider>
            <RouteContainer />
          </AuthProvider>
        </ToasterProvider>
      </GoogleOAuthProvider>
    </>
  )
}

export default App
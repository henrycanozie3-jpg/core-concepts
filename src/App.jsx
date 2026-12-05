import Welcome from './Welcome';
import Button from './Button';
import { Hello } from './Hello';
import { ContactForm } from './ContractForm';
import { StyleForm } from './StyledForm';
import { CandidateProfile } from './CandidateProfile';
import { Product } from './Product';
import { Greeting } from './Greeting';
import { CardWrapper } from './CardWrapper';
import { UserDetails } from './UserDetails';
import { ProductList } from './ProjectList';
import { NameList } from './NameList';
import './App.css'
import { TodoList } from './TodoList';
import { Alert } from './Alert';
import { NewButton } from './NewButton';
import { CustomButton } from './CustomButton';
import { Contact } from './Contact';
import { Newsletter } from './Newsletter';
import { Menu } from './Menu';

function App() {

  return (
    <>
    <Menu />
    <Contact />
    <Newsletter />
    <CustomButton />
    <Alert> Your Changes are going to be saved!</Alert>
    <Alert type="error"> Your Changes are going to be saved!</Alert>
    <NewButton />
    <TodoList />
    <NameList />
    <ProductList />
    <UserDetails name="Bruce Wayne" isOnline={true} isPrenium={true} isNewUser={true} role="admin" />
    <UserDetails name="Clark Kent" isOnline={true} hideOffline={true} role="vip" />
    <CardWrapper title=" User Profile">
      <p>Bruce</p>
      <p>batman@jl.com</p>
      <button>Edit Profile</button>
    </CardWrapper>
    <Greeting name="Bruce" message="Goodmorning" />
     <Greeting name="Clark"/>
      <Greeting message="Welcome"/>
       <Greeting />
    <Product title="Gaming laptop" price={1200} inStock={true} categories={['Electronics', 'Computers', "Gaming"]} />
    <Welcome name="Bruce" alias="Batman" />
    <Welcome name="Clark" alias="Superman" />
    <Welcome name="Diana" alias="Wonder Woman" />
    <CandidateProfile />
      <Hello/>
      <StyleForm />
      <Welcome />
      <ContactForm />
      <Button />
    </>
  )
}

export default App

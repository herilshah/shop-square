import React, { useState } from 'react';
import styled from 'styled-components';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Card } from '../../components/Card';
import { theme } from '../../styles/theme';
import { User, Mail, Phone, MapPin, Edit3, Save, X } from 'lucide-react';

const ProfileContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: ${theme.spacing.xl} ${theme.spacing.md};
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.xl};
`;

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.white};
  font-size: 32px;
  font-weight: bold;
`;

const UserInfo = styled.div`
  flex: 1;
`;

const Name = styled.h1`
  color: ${theme.colors.text};
  margin-bottom: ${theme.spacing.sm};
`;

const Email = styled.p`
  color: ${theme.colors.secondary};
  margin-bottom: ${theme.spacing.xs};
`;

const UserType = styled.span`
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.sm};
  font-size: 12px;
  font-weight: 500;
  text-transform: uppercase;
`;

const EditButton = styled(Button)`
  align-self: flex-start;
`;

const ProfileCard = styled(Card)`
  margin-bottom: ${theme.spacing.lg};
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: between;
  margin-bottom: ${theme.spacing.lg};
`;

const CardTitle = styled.h2`
  color: ${theme.colors.text};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.lg};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: ${theme.spacing.lg};
  margin-bottom: ${theme.spacing.lg};
`;

const StatCard = styled(Card)`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 32px;
  font-weight: bold;
  color: ${theme.colors.primary};
  margin-bottom: ${theme.spacing.sm};
`;

const StatLabel = styled.div`
  color: ${theme.colors.secondary};
  font-size: 14px;
`;

export const Profile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, City, State 12345',
    bio: 'Passionate shopper and entrepreneur',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    // Save logic would go here
    setIsEditing(false);
    console.log('Profile updated:', profileData);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data if needed
  };

  const userInitials = `${profileData.firstName[0]}${profileData.lastName[0]}`;

  return (
    <ProfileContainer>
      <Header>
        <Avatar>{userInitials}</Avatar>
        <UserInfo>
          <Name>{profileData.firstName} {profileData.lastName}</Name>
          <Email>{profileData.email}</Email>
          <UserType>Customer</UserType>
        </UserInfo>
        {!isEditing && (
          <EditButton
            variant="outline"
            onClick={() => setIsEditing(true)}
          >
            <Edit3 size={16} />
            Edit Profile
          </EditButton>
        )}
      </Header>

      <StatsGrid>
        <StatCard>
          <StatNumber>12</StatNumber>
          <StatLabel>Orders Placed</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>3</StatNumber>
          <StatLabel>Favorite Shops</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>$1,234</StatNumber>
          <StatLabel>Total Spent</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>5</StatNumber>
          <StatLabel>Reviews Written</StatLabel>
        </StatCard>
      </StatsGrid>

      <ProfileCard>
        <CardHeader>
          <CardTitle>
            <User size={20} />
            Personal Information
          </CardTitle>
        </CardHeader>

        {isEditing ? (
          <Form>
            <FormGroup>
              <Input
                label="First Name"
                name="firstName"
                value={profileData.firstName}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <FormGroup>
              <Input
                label="Last Name"
                name="lastName"
                value={profileData.lastName}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <FormGroup>
              <Input
                label="Email"
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <FormGroup>
              <Input
                label="Phone"
                type="tel"
                name="phone"
                value={profileData.phone}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <FormGroup style={{ gridColumn: '1 / -1' }}>
              <Input
                label="Address"
                name="address"
                value={profileData.address}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <FormGroup style={{ gridColumn: '1 / -1' }}>
              <Input
                label="Bio"
                name="bio"
                value={profileData.bio}
                onChange={handleChange}
                fullWidth
              />
            </FormGroup>
            <ButtonGroup>
              <Button onClick={handleSave}>
                <Save size={16} />
                Save Changes
              </Button>
              <Button variant="secondary" onClick={handleCancel}>
                <X size={16} />
                Cancel
              </Button>
            </ButtonGroup>
          </Form>
        ) : (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.spacing.lg, marginBottom: theme.spacing.lg }}>
              <div>
                <strong>First Name:</strong> {profileData.firstName}
              </div>
              <div>
                <strong>Last Name:</strong> {profileData.lastName}
              </div>
              <div>
                <strong>Email:</strong> {profileData.email}
              </div>
              <div>
                <strong>Phone:</strong> {profileData.phone}
              </div>
            </div>
            <div style={{ marginBottom: theme.spacing.lg }}>
              <strong>Address:</strong> {profileData.address}
            </div>
            <div>
              <strong>Bio:</strong> {profileData.bio}
            </div>
          </div>
        )}
      </ProfileCard>
    </ProfileContainer>
  );
};

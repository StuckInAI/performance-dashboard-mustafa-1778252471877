import { useState } from 'react';
import styles from '@/pages/SettingsPage.module.css';
import Card from '@/components/ui/Card';
import { Save, Bell, Lock, User, Globe } from 'lucide-react';

type SettingsSection = 'profile' | 'notifications' | 'security' | 'general';

const sections: { id: SettingsSection; label: string; icon: React.ReactNode }[] = [
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
  { id: 'security', label: 'Security', icon: <Lock size={16} /> },
  { id: 'general', label: 'General', icon: <Globe size={16} /> },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <Card className={styles.sidebar}>
          <nav className={styles.sideNav}>
            {sections.map((s) => (
              <button
                key={s.id}
                className={`${styles.sideNavItem} ${activeSection === s.id ? styles.sideNavActive : ''}`}
                onClick={() => setActiveSection(s.id)}
              >
                <span className={styles.sideNavIcon}>{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </nav>
        </Card>

        <div className={styles.content}>
          {activeSection === 'profile' && <ProfileSection />}
          {activeSection === 'notifications' && <NotificationsSection />}
          {activeSection === 'security' && <SecuritySection />}
          {activeSection === 'general' && <GeneralSection />}

          <div className={styles.saveRow}>
            <button className={`${styles.saveBtn} ${saved ? styles.saveBtnSaved : ''}`} onClick={handleSave}>
              <Save size={16} />
              <span>{saved ? 'Saved!' : 'Save Changes'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  return (
    <Card title="Profile Settings">
      <div className={styles.formGrid}>
        <div className={styles.avatarSection}>
          <div className={styles.bigAvatar}>A</div>
          <div>
            <p className={styles.avatarName}>Admin User</p>
            <p className={styles.avatarRole}>Super Admin</p>
            <button className={styles.changeAvatarBtn}>Change Photo</button>
          </div>
        </div>
        <FormField label="Full Name" defaultValue="Admin User" />
        <FormField label="Email Address" defaultValue="admin@example.com" type="email" />
        <FormField label="Job Title" defaultValue="Product Manager" />
        <FormField label="Department" defaultValue="Engineering" />
        <FormField label="Phone" defaultValue="+1 (555) 000-0000" type="tel" />
        <FormField label="Location" defaultValue="San Francisco, CA" />
      </div>
    </Card>
  );
}

function NotificationsSection() {
  return (
    <Card title="Notification Preferences">
      <div className={styles.toggleList}>
        <ToggleItem label="Email Notifications" desc="Receive updates via email" defaultChecked />
        <ToggleItem label="Push Notifications" desc="Browser push alerts" defaultChecked />
        <ToggleItem label="Weekly Digest" desc="Weekly summary report" />
        <ToggleItem label="New User Alerts" desc="Alert when new user joins" defaultChecked />
        <ToggleItem label="Security Alerts" desc="Login attempts and anomalies" defaultChecked />
        <ToggleItem label="Marketing Emails" desc="Product news and offers" />
      </div>
    </Card>
  );
}

function SecuritySection() {
  return (
    <Card title="Security Settings">
      <div className={styles.formGrid}>
        <FormField label="Current Password" type="password" defaultValue="" />
        <FormField label="New Password" type="password" defaultValue="" />
        <FormField label="Confirm Password" type="password" defaultValue="" />
      </div>
      <div className={styles.divider} />
      <div className={styles.toggleList}>
        <ToggleItem label="Two-Factor Authentication" desc="Require 2FA on login" />
        <ToggleItem label="Session Timeout" desc="Auto logout after 30 min of inactivity" defaultChecked />
      </div>
    </Card>
  );
}

function GeneralSection() {
  return (
    <Card title="General Settings">
      <div className={styles.formGrid}>
        <div className={styles.selectField}>
          <label className={styles.fieldLabel}>Language</label>
          <select className={styles.select}>
            <option>English (US)</option>
            <option>French</option>
            <option>German</option>
            <option>Spanish</option>
          </select>
        </div>
        <div className={styles.selectField}>
          <label className={styles.fieldLabel}>Timezone</label>
          <select className={styles.select}>
            <option>America/New_York</option>
            <option>America/Los_Angeles</option>
            <option>Europe/London</option>
            <option>Asia/Tokyo</option>
          </select>
        </div>
        <div className={styles.selectField}>
          <label className={styles.fieldLabel}>Date Format</label>
          <select className={styles.select}>
            <option>MM/DD/YYYY</option>
            <option>DD/MM/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.toggleList}>
        <ToggleItem label="Dark Mode" desc="Use dark color theme" defaultChecked />
        <ToggleItem label="Compact Layout" desc="Reduce spacing for more content" />
      </div>
    </Card>
  );
}

type FormFieldProps = {
  label: string;
  defaultValue: string;
  type?: string;
};

function FormField({ label, defaultValue, type = 'text' }: FormFieldProps) {
  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel}>{label}</label>
      <input
        type={type}
        defaultValue={defaultValue}
        className={styles.input}
      />
    </div>
  );
}

type ToggleItemProps = {
  label: string;
  desc: string;
  defaultChecked?: boolean;
};

function ToggleItem({ label, desc, defaultChecked = false }: ToggleItemProps) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className={styles.toggleItem}>
      <div>
        <p className={styles.toggleLabel}>{label}</p>
        <p className={styles.toggleDesc}>{desc}</p>
      </div>
      <button
        className={`${styles.toggle} ${on ? styles.toggleOn : ''}`}
        onClick={() => setOn(!on)}
        aria-pressed={on}
      >
        <span className={styles.toggleKnob} />
      </button>
    </div>
  );
}

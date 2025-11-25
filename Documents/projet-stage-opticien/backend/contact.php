<?php
$config = require __DIR__ . '/config.php';

$nom = trim($_POST['nom'] ?? '');
$email = trim($_POST['email'] ?? '');
$telephone = trim($_POST['telephone'] ?? '');
$message = trim($_POST['message'] ?? '');

if ($nom === '' || $email === '' || $message === '') {
  exit('Veuillez remplir tous les champs.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  exit('Adresse e-mail invalide.');
}

$contenu = "Nom : $nom\nEmail : $email\nTéléphone : $telephone\n\nMessage :\n$message";

$file = $config['log_path'];
file_put_contents($file, "=== " . date('Y-m-d H:i:s') . " ===\n$contenu\n\n", FILE_APPEND);

echo "Merci, votre message a bien été enregistré.";
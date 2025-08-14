<?php
header('Content-Type: application/json');

$host = "localhost";
$username = "root";
$psw = "";
$bdname = "plaisir";

$conn = new mysqli($host, $username, $psw, $bdname);
if ($conn->connect_error) {
    echo json_encode([
        'success' => false,
        'message' => "Erreur de connexion à la base de données."
    ]);
    exit;
}

// Vérifier que toutes les données sont présentes
if (
    isset($_POST['nom'], $_POST['produit'], $_POST['quantite'], $_POST['phone'], $_POST['lieu'], $_POST['note'])
) {
    $nom = $_POST['nom'];
    $produit = $_POST['produit'];
    $quantite = $_POST['quantite'];
    $phone = $_POST['phone'];
    $lieu = $_POST['lieu'];
    $note = $_POST['note'];

    $stmt = $conn->prepare("INSERT INTO Commande(Nom, Produit, Quantite, Phone, Lieu, Note) VALUES (?, ?, ?, ?, ?, ?)");
    if ($stmt) {
        $stmt->bind_param("ssisss", $nom, $produit, $quantite, $phone, $lieu, $note);
        if ($stmt->execute()) {
            echo json_encode([
                'success' => true,
                'message' => "Commande validée avec succès."
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => "Erreur lors de l'enregistrement de la commande."
            ]);
        }
        $stmt->close();
    } else {
        echo json_encode([
            'success' => false,
            'message' => "Erreur de préparation de la requête."
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => "Données manquantes."
    ]);
}

$conn->close();
?>
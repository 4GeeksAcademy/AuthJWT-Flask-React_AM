"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import request, jsonify, Blueprint
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from flask_cors import CORS

from api.models import db, User
api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/signup', methods=['POST'])
def signup():

# Obtiene los datos enviados desde el frontend.
    body = request.get_json()

    email = body.get("email")
    password = body.get("password")

# Verifica que ambos campos hayan sido enviados.
    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = User.query.filter_by(email=email).first()

# Comprueba si ya existe un usuario con ese correo.
    if user:
        return jsonify({
            "message": "User already exists"
        }), 409

# Crea el nuevo usuario.
    new_user = User(
        email=email,
        password=password,
        is_active=True
    )

# Guarda el usuario en la base de datos.
    db.session.add(new_user)
    db.session.commit()

    return jsonify({
        "message": "User created successfully"
    }), 201


@api.route('/login', methods=['POST'])
def login():

    body = request.get_json()

    email = body.get("email")
    password = body.get("password")
# Busca un usuario con las credenciales recibidas.
    user = User.query.filter_by(
        email=email,
        password=password
    ).first()

    if not user:
        return jsonify({
            "message": "Invalid email or password"
        }), 401

# Genera un JWT para el usuario autenticado.
    access_token = create_access_token(identity=str(user.id))

    return jsonify({
        "token": access_token
    }), 200


@api.route('/private', methods=['GET'])
@jwt_required()
def private():

    # Obtiene el identificador del usuario desde el JWT.
    user_id = int(get_jwt_identity())

    # Recupera el usuario autenticado desde la base de datos.
    user = db.session.get(User, user_id)

    return jsonify({
        "message": f"Welcome {user.email}",
        "user_id": user.id
    }), 200
